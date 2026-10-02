package com.example.aplicacionboib

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.aplicacionboib.ui.QuizScreen as QuizScreenState
import com.example.aplicacionboib.ui.QuizViewModel
import com.example.aplicacionboib.ui.screens.HomeScreen
import com.example.aplicacionboib.ui.screens.QuizScreen
import com.example.aplicacionboib.ui.screens.ResultsScreen
import com.example.aplicacionboib.ui.theme.AplicacionBOIBTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            AplicacionBOIBTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    NursingQuizApp()
                }
            }
        }
    }
}

@Composable
fun NursingQuizApp(viewModel: QuizViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    BackHandler(enabled = uiState.currentScreen != QuizScreenState.HOME) {
        viewModel.navigateBack()
    }

    when (uiState.currentScreen) {
        QuizScreenState.HOME -> {
            HomeScreen(
                state = uiState,
                onSelectCategory = { category -> viewModel.selectCategory(category) },
                onStartQuiz = { viewModel.startQuiz() },
                onLoadCustomJson = { json -> viewModel.loadCustomJson(json) },
                onReloadAssets = { viewModel.loadQuestions() }
            )
        }
        QuizScreenState.QUIZ -> {
            QuizScreen(
                state = uiState,
                onSelectOption = { index -> viewModel.selectOption(index) },
                onSubmitAnswer = { viewModel.submitAnswer() },
                onNextQuestion = { viewModel.nextQuestion() },
                onNavigateBack = { viewModel.navigateBack() },
                onGoHome = { viewModel.goHome() }
            )
        }
        QuizScreenState.RESULTS -> {
            ResultsScreen(
                state = uiState,
                onRestartQuiz = { viewModel.restartQuiz() },
                onGoHome = { viewModel.goHome() }
            )
        }
    }
}
