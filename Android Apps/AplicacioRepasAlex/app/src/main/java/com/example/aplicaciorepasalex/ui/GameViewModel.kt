package com.example.aplicaciorepasalex.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.aplicaciorepasalex.generator.QuestionGenerator
import com.example.aplicaciorepasalex.model.GameMode
import com.example.aplicaciorepasalex.model.GameSummary
import com.example.aplicaciorepasalex.model.MathTopic
import com.example.aplicaciorepasalex.model.Question
import com.example.aplicaciorepasalex.model.QuestionResult
import com.example.aplicaciorepasalex.model.TopicStats
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

enum class ScreenState {
    HOME,
    GAME,
    GAME_OVER,
    STATS
}

data class UiState(
    val currentScreen: ScreenState = ScreenState.HOME,
    val selectedMode: GameMode = GameMode.PRACTICA,
    val selectedTopic: MathTopic = MathTopic.MEZCLA,
    
    // Game in progress state
    val questions: List<Question> = emptyList(),
    val currentIndex: Int = 0,
    val selectedOptionIndex: Int = -1,
    val isAnswerConfirmed: Boolean = false,
    val isCorrect: Boolean = false,
    
    val score: Int = 0,
    val streak: Int = 0,
    val maxStreak: Int = 0,
    val lives: Int = 3,
    val timeLeftSeconds: Int = 90,
    val showExplanation: Boolean = false,
    
    // Results & Stats
    val currentResults: List<QuestionResult> = emptyList(),
    val lastSummary: GameSummary? = null,
    val topicStatsMap: Map<MathTopic, TopicStats> = MathTopic.entries.associateWith { TopicStats(it) },
    val historySummaries: List<GameSummary> = emptyList()
)

class GameViewModel : ViewModel() {

    private val _uiState = MutableStateFlow(UiState())
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    private var timerJob: Job? = null

    fun selectGameMode(mode: GameMode) {
        _uiState.update { it.copy(selectedMode = mode) }
    }

    fun selectTopic(topic: MathTopic) {
        _uiState.update { it.copy(selectedTopic = topic) }
    }

    fun startGame() {
        val mode = _uiState.value.selectedMode
        val topic = _uiState.value.selectedTopic
        
        val questionCount = when (mode) {
            GameMode.PRACTICA -> 15
            GameMode.CONTRARRELOJ -> 30
            GameMode.EXAMEN -> 10
        }

        val generatedQuestions = QuestionGenerator.generateQuestions(topic, questionCount)

        _uiState.update {
            it.copy(
                currentScreen = ScreenState.GAME,
                questions = generatedQuestions,
                currentIndex = 0,
                selectedOptionIndex = -1,
                isAnswerConfirmed = false,
                isCorrect = false,
                score = 0,
                streak = 0,
                maxStreak = 0,
                lives = 3,
                timeLeftSeconds = if (mode == GameMode.CONTRARRELOJ) 90 else 0,
                showExplanation = false,
                currentResults = emptyList()
            )
        }

        timerJob?.cancel()
        if (mode == GameMode.CONTRARRELOJ) {
            startTimer()
        }
    }

    private fun startTimer() {
        timerJob = viewModelScope.launch {
            while (_uiState.value.timeLeftSeconds > 0 && _uiState.value.currentScreen == ScreenState.GAME) {
                delay(1000L)
                _uiState.update {
                    val newTime = it.timeLeftSeconds - 1
                    if (newTime <= 0) {
                        finishGame()
                        it.copy(timeLeftSeconds = 0)
                    } else {
                        it.copy(timeLeftSeconds = newTime)
                    }
                }
            }
        }
    }

    fun selectOption(optionIndex: Int) {
        if (_uiState.value.isAnswerConfirmed) return
        _uiState.update { it.copy(selectedOptionIndex = optionIndex) }
    }

    fun confirmAnswer() {
        val state = _uiState.value
        if (state.selectedOptionIndex < 0 || state.isAnswerConfirmed) return

        val currentQuestion = state.questions.getOrNull(state.currentIndex) ?: return
        val correct = state.selectedOptionIndex == currentQuestion.correctAnswerIndex

        val newStreak = if (correct) state.streak + 1 else 0
        val newMaxStreak = maxOf(state.maxStreak, newStreak)

        // Points multiplier based on streak
        val multiplier = 1 + (newStreak / 3)
        val addedPoints = if (correct) currentQuestion.difficulty.pointsMultiplier * multiplier else 0

        val newLives = if (!correct && state.selectedMode != GameMode.PRACTICA) {
            state.lives - 1
        } else {
            state.lives
        }

        val result = QuestionResult(
            question = currentQuestion,
            selectedIndex = state.selectedOptionIndex,
            isCorrect = correct
        )

        _uiState.update {
            it.copy(
                isAnswerConfirmed = true,
                isCorrect = correct,
                score = it.score + addedPoints,
                streak = newStreak,
                maxStreak = newMaxStreak,
                lives = newLives,
                currentResults = it.currentResults + result
            )
        }

        // Auto show explanation in Practice mode if incorrect
        if (!correct && state.selectedMode == GameMode.PRACTICA) {
            _uiState.update { it.copy(showExplanation = true) }
        }

        // Check if game over by lives
        if (newLives <= 0) {
            viewModelScope.launch {
                delay(1200L)
                finishGame()
            }
        }
    }

    fun nextQuestion() {
        val state = _uiState.value
        val nextIdx = state.currentIndex + 1

        if (nextIdx >= state.questions.size) {
            finishGame()
        } else {
            _uiState.update {
                it.copy(
                    currentIndex = nextIdx,
                    selectedOptionIndex = -1,
                    isAnswerConfirmed = false,
                    isCorrect = false,
                    showExplanation = false
                )
            }
        }
    }

    fun toggleExplanation(show: Boolean) {
        _uiState.update { it.copy(showExplanation = show) }
    }

    private fun finishGame() {
        timerJob?.cancel()
        val state = _uiState.value

        val summary = GameSummary(
            mode = state.selectedMode,
            topic = state.selectedTopic,
            totalQuestions = state.currentResults.size,
            correctAnswers = state.currentResults.count { it.isCorrect },
            finalScore = state.score,
            maxStreak = state.maxStreak,
            results = state.currentResults
        )

        // Update Topic Stats
        val updatedMap = state.topicStatsMap.toMutableMap()
        state.currentResults.forEach { res ->
            val topic = res.question.topic
            val stats = updatedMap[topic] ?: TopicStats(topic)
            stats.totalAnswered += 1
            if (res.isCorrect) stats.correctCount += 1
            updatedMap[topic] = stats
        }

        _uiState.update {
            it.copy(
                currentScreen = ScreenState.GAME_OVER,
                lastSummary = summary,
                topicStatsMap = updatedMap,
                historySummaries = it.historySummaries + summary
            )
        }
    }

    fun navigateToHome() {
        timerJob?.cancel()
        _uiState.update { it.copy(currentScreen = ScreenState.HOME) }
    }

    fun navigateToStats() {
        _uiState.update { it.copy(currentScreen = ScreenState.STATS) }
    }
}
