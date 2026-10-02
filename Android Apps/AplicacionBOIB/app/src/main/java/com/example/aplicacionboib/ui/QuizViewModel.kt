package com.example.aplicacionboib.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import com.example.aplicacionboib.data.QuestionRepository
import com.example.aplicacionboib.model.Question
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

enum class QuizScreen {
    HOME,
    QUIZ,
    RESULTS
}

data class QuizUiState(
    val currentScreen: QuizScreen = QuizScreen.HOME,
    val allQuestions: List<Question> = emptyList(),
    val categories: List<String> = listOf("Todas"),
    val selectedCategory: String = "Todas",
    val activeQuestions: List<Question> = emptyList(),
    val currentQuestionIndex: Int = 0,
    val selectedOptionIndex: Int? = null,
    val isAnswerSubmitted: Boolean = false,
    val score: Int = 0,
    val errorMessage: String? = null
) {
    val currentQuestion: Question?
        get() = if (activeQuestions.isNotEmpty() && currentQuestionIndex in activeQuestions.indices) {
            activeQuestions[currentQuestionIndex]
        } else null

    val totalQuestions: Int
        get() = activeQuestions.size

    val progress: Float
        get() = if (totalQuestions > 0) (currentQuestionIndex + 1).toFloat() / totalQuestions else 0f
}

class QuizViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = QuestionRepository(application)
    private val _uiState = MutableStateFlow(QuizUiState())
    val uiState: StateFlow<QuizUiState> = _uiState.asStateFlow()

    init {
        loadQuestions()
    }

    fun loadQuestions() {
        val questions = repository.loadQuestionsFromAssets()
        if (questions.isEmpty()) {
            _uiState.update {
                it.copy(errorMessage = "No se pudieron cargar las preguntas del archivo JSON.")
            }
        } else {
            val categories = listOf("Todas") + questions.map { it.categoria }.distinct()
            _uiState.update {
                it.copy(
                    allQuestions = questions,
                    categories = categories,
                    errorMessage = null
                )
            }
        }
    }

    fun selectCategory(category: String) {
        _uiState.update { it.copy(selectedCategory = category) }
    }

    fun startQuiz() {
        val filtered = if (_uiState.value.selectedCategory == "Todas") {
            _uiState.value.allQuestions
        } else {
            _uiState.value.allQuestions.filter { it.categoria == _uiState.value.selectedCategory }
        }

        if (filtered.isEmpty()) {
            _uiState.update { it.copy(errorMessage = "No hay preguntas disponibles para esta categoría.") }
            return
        }

        _uiState.update {
            it.copy(
                activeQuestions = filtered.shuffled(),
                currentQuestionIndex = 0,
                selectedOptionIndex = null,
                isAnswerSubmitted = false,
                score = 0,
                currentScreen = QuizScreen.QUIZ,
                errorMessage = null
            )
        }
    }

    fun selectOption(optionIndex: Int) {
        if (_uiState.value.isAnswerSubmitted) return
        _uiState.update { it.copy(selectedOptionIndex = optionIndex) }
    }

    fun submitAnswer() {
        val state = _uiState.value
        val currentQ = state.currentQuestion ?: return
        val selectedOption = state.selectedOptionIndex ?: return

        if (state.isAnswerSubmitted) return

        val isCorrect = selectedOption == currentQ.respuestaCorrecta
        val newScore = if (isCorrect) state.score + 1 else state.score

        _uiState.update {
            it.copy(
                isAnswerSubmitted = true,
                score = newScore
            )
        }
    }

    fun nextQuestion() {
        val state = _uiState.value
        if (state.currentQuestionIndex + 1 < state.totalQuestions) {
            _uiState.update {
                it.copy(
                    currentQuestionIndex = it.currentQuestionIndex + 1,
                    selectedOptionIndex = null,
                    isAnswerSubmitted = false
                )
            }
        } else {
            _uiState.update {
                it.copy(currentScreen = QuizScreen.RESULTS)
            }
        }
    }

    fun navigateBack() {
        val state = _uiState.value
        when (state.currentScreen) {
            QuizScreen.QUIZ -> {
                if (state.currentQuestionIndex > 0) {
                    _uiState.update {
                        it.copy(
                            currentQuestionIndex = it.currentQuestionIndex - 1,
                            selectedOptionIndex = null,
                            isAnswerSubmitted = false
                        )
                    }
                } else {
                    goHome()
                }
            }
            QuizScreen.RESULTS -> goHome()
            QuizScreen.HOME -> { /* Natural exit */ }
        }
    }

    fun restartQuiz() {
        startQuiz()
    }

    fun goHome() {
        _uiState.update {
            it.copy(
                currentScreen = QuizScreen.HOME,
                currentQuestionIndex = 0,
                selectedOptionIndex = null,
                isAnswerSubmitted = false,
                score = 0
            )
        }
    }

    fun loadCustomJson(jsonContent: String) {
        val questions = repository.parseQuestions(jsonContent)
        if (questions.isNotEmpty()) {
            val categories = listOf("Todas") + questions.map { it.categoria }.distinct()
            _uiState.update {
                it.copy(
                    allQuestions = questions,
                    categories = categories,
                    selectedCategory = "Todas",
                    errorMessage = null
                )
            }
        } else {
            _uiState.update {
                it.copy(errorMessage = "El formato JSON introducido no es válido.")
            }
        }
    }
}
