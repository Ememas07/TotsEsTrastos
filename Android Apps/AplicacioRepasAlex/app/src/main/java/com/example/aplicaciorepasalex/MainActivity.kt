package com.example.aplicaciorepasalex

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import com.example.aplicaciorepasalex.ui.GameViewModel
import com.example.aplicaciorepasalex.ui.ScreenState
import com.example.aplicaciorepasalex.ui.screens.GameOverScreen
import com.example.aplicaciorepasalex.ui.screens.GameScreen
import com.example.aplicaciorepasalex.ui.screens.HomeScreen
import com.example.aplicaciorepasalex.ui.screens.StatsScreen
import com.example.aplicaciorepasalex.ui.theme.AplicacioRepasAlexTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            AplicacioRepasAlexTheme {
                RepasoMathApp()
            }
        }
    }
}

@Composable
fun RepasoMathApp(
    viewModel: GameViewModel = remember { GameViewModel() }
) {
    val uiState by viewModel.uiState.collectAsState()

    Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
        Box(modifier = Modifier.padding(innerPadding)) {
            when (uiState.currentScreen) {
                ScreenState.HOME -> HomeScreen(
                    selectedMode = uiState.selectedMode,
                    selectedTopic = uiState.selectedTopic,
                    onSelectMode = viewModel::selectGameMode,
                    onSelectTopic = viewModel::selectTopic,
                    onStartGame = viewModel::startGame,
                    onOpenStats = viewModel::navigateToStats
                )
                ScreenState.GAME -> GameScreen(
                    mode = uiState.selectedMode,
                    question = uiState.questions.getOrNull(uiState.currentIndex),
                    currentIndex = uiState.currentIndex,
                    totalQuestions = uiState.questions.size,
                    score = uiState.score,
                    streak = uiState.streak,
                    lives = uiState.lives,
                    timeLeftSeconds = uiState.timeLeftSeconds,
                    selectedOptionIndex = uiState.selectedOptionIndex,
                    isAnswerConfirmed = uiState.isAnswerConfirmed,
                    isCorrect = uiState.isCorrect,
                    showExplanation = uiState.showExplanation,
                    onSelectOption = viewModel::selectOption,
                    onConfirmAnswer = viewModel::confirmAnswer,
                    onNextQuestion = viewModel::nextQuestion,
                    onToggleExplanation = viewModel::toggleExplanation
                )
                ScreenState.GAME_OVER -> GameOverScreen(
                    summary = uiState.lastSummary,
                    onPlayAgain = viewModel::startGame,
                    onGoHome = viewModel::navigateToHome
                )
                ScreenState.STATS -> StatsScreen(
                    topicStatsMap = uiState.topicStatsMap,
                    historySummaries = uiState.historySummaries,
                    onGoHome = viewModel::navigateToHome
                )
            }
        }
    }
}
