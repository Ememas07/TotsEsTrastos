package com.example.aplicaciorepasalex.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.aplicaciorepasalex.model.GameMode
import com.example.aplicaciorepasalex.model.Question
import com.example.aplicaciorepasalex.ui.components.DopamineDogBanner
import com.example.aplicaciorepasalex.ui.components.ExplanationDialog
import com.example.aplicaciorepasalex.ui.components.HeaderHud
import com.example.aplicaciorepasalex.ui.components.OptionCard
import com.example.aplicaciorepasalex.ui.components.QuestionCard

@Composable
fun GameScreen(
    mode: GameMode,
    question: Question?,
    currentIndex: Int,
    totalQuestions: Int,
    score: Int,
    streak: Int,
    lives: Int,
    timeLeftSeconds: Int,
    selectedOptionIndex: Int,
    isAnswerConfirmed: Boolean,
    isCorrect: Boolean,
    showExplanation: Boolean,
    onSelectOption: (Int) -> Unit,
    onConfirmAnswer: () -> Unit,
    onNextQuestion: () -> Unit,
    onToggleExplanation: (Boolean) -> Unit,
    modifier: Modifier = Modifier
) {
    if (question == null) return

    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Header HUD
        HeaderHud(
            mode = mode,
            score = score,
            streak = streak,
            lives = lives,
            timeLeftSeconds = timeLeftSeconds,
            totalQuestions = totalQuestions,
            currentIndex = currentIndex
        )

        Spacer(modifier = Modifier.height(16.dp))

        // Question Card
        QuestionCard(question = question)

        Spacer(modifier = Modifier.height(20.dp))

        // Options
        question.options.forEachIndexed { index, optionText ->
            OptionCard(
                text = optionText,
                isSelected = selectedOptionIndex == index,
                isConfirmed = isAnswerConfirmed,
                isCorrectAnswer = question.correctAnswerIndex == index,
                isUserSelection = selectedOptionIndex == index,
                onClick = { onSelectOption(index) },
                modifier = Modifier.padding(vertical = 4.dp)
            )
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Dog Propeller Sticker Banner on Correct Answer!
        AnimatedVisibility(
            visible = isAnswerConfirmed && isCorrect,
            enter = scaleIn() + fadeIn(),
            exit = scaleOut() + fadeOut()
        ) {
            DopamineDogBanner(modifier = Modifier.padding(bottom = 12.dp))
        }

        // Action Buttons
        Column(
            modifier = Modifier.fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            if (!isAnswerConfirmed) {
                Button(
                    onClick = onConfirmAnswer,
                    enabled = selectedOptionIndex >= 0,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text(
                        text = "Comprobar Respuesta",
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            } else {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedButton(
                        onClick = { onToggleExplanation(true) },
                        modifier = Modifier
                            .weight(1f)
                            .height(52.dp),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Text(
                            text = "💡 Explicación",
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Button(
                        onClick = onNextQuestion,
                        modifier = Modifier
                            .weight(1.2f)
                            .height(52.dp),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Text(
                            text = if (currentIndex + 1 >= totalQuestions) "Ver Resultados 🏆" else "Siguiente ➡️",
                            fontSize = 16.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))
    }

    // Explanation Dialog
    if (showExplanation) {
        ExplanationDialog(
            explanation = question.explanation,
            onDismiss = { onToggleExplanation(false) }
        )
    }
}
