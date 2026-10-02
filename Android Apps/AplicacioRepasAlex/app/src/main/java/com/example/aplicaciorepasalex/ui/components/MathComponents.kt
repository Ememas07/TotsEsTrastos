package com.example.aplicaciorepasalex.ui.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.aplicaciorepasalex.model.GameMode
import com.example.aplicaciorepasalex.model.Question

@Composable
fun HeaderHud(
    mode: GameMode,
    score: Int,
    streak: Int,
    lives: Int,
    timeLeftSeconds: Int,
    totalQuestions: Int,
    currentIndex: Int,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.7f)
        ),
        elevation = CardDefaults.cardElevation(2.dp)
    ) {
        Column(
            modifier = Modifier.padding(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Topic / Progress
                Surface(
                    color = MaterialTheme.colorScheme.primaryContainer,
                    shape = RoundedCornerShape(8.dp)
                ) {
                    Text(
                        text = "Pregunta ${currentIndex + 1} / $totalQuestions",
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                        style = MaterialTheme.typography.labelLarge,
                        color = MaterialTheme.colorScheme.onPrimaryContainer,
                        fontWeight = FontWeight.Bold
                    )
                }

                // Streak Badge
                AnimatedVisibility(
                    visible = streak >= 2,
                    enter = scaleIn() + fadeIn(),
                    exit = scaleOut() + fadeOut()
                ) {
                    Surface(
                        color = Color(0xFFFF9800),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "🔥 Racha x$streak",
                                color = Color.White,
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.ExtraBold
                            )
                        }
                    }
                }

                // Score
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "⭐",
                        fontSize = 18.sp
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = "$score pts",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Secondary row: Lives or Timer
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                if (mode == GameMode.CONTRARRELOJ) {
                    val progress = (timeLeftSeconds / 90f).coerceIn(0f, 1f)
                    val timerColor = when {
                        timeLeftSeconds <= 15 -> Color(0xFFE53935)
                        timeLeftSeconds <= 35 -> Color(0xFFFFB300)
                        else -> Color(0xFF4CAF50)
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "⏱️ ${timeLeftSeconds}s",
                            style = MaterialTheme.typography.labelLarge,
                            fontWeight = FontWeight.Bold,
                            color = timerColor
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        LinearProgressIndicator(
                            progress = { progress },
                            modifier = Modifier
                                .weight(1f)
                                .height(8.dp)
                                .clip(RoundedCornerShape(4.dp)),
                            color = timerColor,
                            trackColor = MaterialTheme.colorScheme.surfaceVariant
                        )
                    }
                } else if (mode == GameMode.EXAMEN) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "Vidas: ",
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.Bold
                        )
                        repeat(3) { i ->
                            Text(
                                text = if (i < lives) "❤️" else "🖤",
                                fontSize = 16.sp
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun QuestionCard(
    question: Question,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(4.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Topic Badge
            Surface(
                color = MaterialTheme.colorScheme.secondaryContainer,
                shape = RoundedCornerShape(12.dp)
            ) {
                Text(
                    text = "${question.topic.badge} ${question.topic.title}",
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSecondaryContainer,
                    fontWeight = FontWeight.Bold
                )
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Prompt
            Text(
                text = question.prompt,
                style = MaterialTheme.typography.bodyLarge,
                textAlign = TextAlign.Center,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )

            Spacer(modifier = Modifier.height(16.dp))

            // Formatted Math Expression Box
            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.35f),
                shape = RoundedCornerShape(16.dp),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.primary.copy(alpha = 0.3f))
            ) {
                Box(
                    modifier = Modifier.padding(vertical = 20.dp, horizontal = 16.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = question.mathExpression,
                        fontSize = 24.sp,
                        fontWeight = FontWeight.ExtraBold,
                        fontFamily = FontFamily.Monospace,
                        textAlign = TextAlign.Center,
                        color = MaterialTheme.colorScheme.primary
                    )
                }
            }
        }
    }
}

@Composable
fun OptionCard(
    text: String,
    isSelected: Boolean,
    isConfirmed: Boolean,
    isCorrectAnswer: Boolean,
    isUserSelection: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val backgroundColor: Color
    val borderColor: Color
    val textColor: Color

    if (isConfirmed) {
        if (isCorrectAnswer) {
            backgroundColor = Color(0xFFE8F5E9)
            borderColor = Color(0xFF2E7D32)
            textColor = Color(0xFF1B5E20)
        } else if (isUserSelection) {
            backgroundColor = Color(0xFFFFEBEE)
            borderColor = Color(0xFFC62828)
            textColor = Color(0xFFB71C1C)
        } else {
            backgroundColor = MaterialTheme.colorScheme.surface
            borderColor = MaterialTheme.colorScheme.outline.copy(alpha = 0.3f)
            textColor = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.5f)
        }
    } else {
        if (isSelected) {
            backgroundColor = MaterialTheme.colorScheme.primaryContainer
            borderColor = MaterialTheme.colorScheme.primary
            textColor = MaterialTheme.colorScheme.onPrimaryContainer
        } else {
            backgroundColor = MaterialTheme.colorScheme.surface
            borderColor = MaterialTheme.colorScheme.outline.copy(alpha = 0.3f)
            textColor = MaterialTheme.colorScheme.onSurface
        }
    }

    val scale by animateFloatAsState(targetValue = if (isSelected && !isConfirmed) 1.02f else 1.0f, label = "scale")

    Card(
        modifier = modifier
            .fillMaxWidth()
            .scale(scale)
            .clickable(enabled = !isConfirmed, onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = backgroundColor),
        border = BorderStroke(if (isSelected || (isConfirmed && (isCorrectAnswer || isUserSelection))) 2.dp else 1.dp, borderColor)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = text,
                fontSize = 18.sp,
                fontWeight = if (isSelected || isCorrectAnswer) FontWeight.Bold else FontWeight.Medium,
                fontFamily = FontFamily.Monospace,
                color = textColor,
                modifier = Modifier.weight(1f)
            )

            if (isConfirmed) {
                if (isCorrectAnswer) {
                    Box(
                        modifier = Modifier
                            .size(28.dp)
                            .background(Color(0xFF2E7D32), CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "✓",
                            color = Color.White,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 14.sp
                        )
                    }
                } else if (isUserSelection) {
                    Box(
                        modifier = Modifier
                            .size(28.dp)
                            .background(Color(0xFFC62828), CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "✕",
                            color = Color.White,
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 14.sp
                        )
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// COLECCIÓN DE ANIMALES DIVERTIOS (DOPAMINA)
// -------------------------------------------------------------

enum class AnimalStickerType(
    val titlePhrase: String,
    val subtitle: String,
    val colorAccent: Color
) {
    DOG_PROPELLER("¡DE LOCOS! 🐶🚁", "¡El perrito gorrocóptero celebra tu acierto!", Color(0xFFFF9800)),
    CAT_ASTRONAUT("¡ASTRONÓMICO! 🐱🚀", "¡El gatito astronauta despega con tu respuesta!", Color(0xFF00E5FF)),
    PANDA_PRO("¡MODO PRO! 🐼🕶️", "¡El panda pro dice que ha sido demasiado fácil!", Color(0xFF424242)),
    BEAR_CROWN("¡REY DE LAS MATES! 🐻👑", "¡El osito te corona por este acierto!", Color(0xFFFFD54F)),
    FROG_PARTY("¡FIESTA TOTAL! 🐸🎉", "¡La ranita da un salto espectacular!", Color(0xFF66BB6A)),
    FOX_SMART("¡MENTE BRILLANTE! 🦊🤓", "¡El zorrito sabio confirma tu genialidad!", Color(0xFFEF6C00)),
    PENGUIN_COOL("¡MÁXIMA FRESCURA! 🐧❄️", "¡El pinguinito admira tu cálculo frío!", Color(0xFF00B0FF))
}

@Composable
fun AnimalStickerCanvas(
    type: AnimalStickerType,
    modifier: Modifier = Modifier
) {
    when (type) {
        AnimalStickerType.DOG_PROPELLER -> DogPropellerSticker(modifier)
        AnimalStickerType.CAT_ASTRONAUT -> CatAstronautSticker(modifier)
        AnimalStickerType.PANDA_PRO -> PandaProSticker(modifier)
        AnimalStickerType.BEAR_CROWN -> BearCrownSticker(modifier)
        AnimalStickerType.FROG_PARTY -> FrogPartySticker(modifier)
        AnimalStickerType.FOX_SMART -> FoxSmartSticker(modifier)
        AnimalStickerType.PENGUIN_COOL -> PenguinWinterSticker(modifier)
    }
}

@Composable
fun DogPropellerSticker(modifier: Modifier = Modifier) {
    val infiniteTransition = rememberInfiniteTransition(label = "propeller")
    val angle by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 360f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 350, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "angle"
    )

    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.58f)
            val headRadius = size.width * 0.30f

            val earColor = Color(0xFF8D6E63)
            drawOval(color = earColor, topLeft = Offset(center.x - headRadius * 1.35f, center.y - headRadius * 0.6f), size = Size(headRadius * 0.7f, headRadius * 1.3f))
            drawOval(color = earColor, topLeft = Offset(center.x + headRadius * 0.65f, center.y - headRadius * 0.6f), size = Size(headRadius * 0.7f, headRadius * 1.3f))

            drawCircle(color = Color(0xFFFFCC80), radius = headRadius, center = center)

            drawOval(color = Color(0xFFFFF8E1), topLeft = Offset(center.x - headRadius * 0.5f, center.y - headRadius * 0.1f), size = Size(headRadius * 1.0f, headRadius * 0.75f))
            drawOval(color = Color(0xFF3E2723), topLeft = Offset(center.x - headRadius * 0.22f, center.y - headRadius * 0.12f), size = Size(headRadius * 0.44f, headRadius * 0.28f))

            val eyeRadius = headRadius * 0.12f
            drawCircle(color = Color(0xFF212121), radius = eyeRadius, center = Offset(center.x - headRadius * 0.45f, center.y - headRadius * 0.35f))
            drawCircle(color = Color.White, radius = eyeRadius * 0.4f, center = Offset(center.x - headRadius * 0.48f, center.y - headRadius * 0.38f))

            drawCircle(color = Color(0xFF212121), radius = eyeRadius, center = Offset(center.x + headRadius * 0.45f, center.y - headRadius * 0.35f))
            drawCircle(color = Color.White, radius = eyeRadius * 0.4f, center = Offset(center.x + headRadius * 0.42f, center.y - headRadius * 0.38f))

            drawOval(color = Color(0xFFFF80AB), topLeft = Offset(center.x - headRadius * 0.18f, center.y + headRadius * 0.25f), size = Size(headRadius * 0.36f, headRadius * 0.4f))

            val hatCenterY = center.y - headRadius * 0.88f
            drawArc(color = Color(0xFFE53935), startAngle = 180f, sweepAngle = 180f, useCenter = true, topLeft = Offset(center.x - headRadius * 0.65f, hatCenterY - headRadius * 0.45f), size = Size(headRadius * 1.3f, headRadius * 0.9f))
            drawRect(color = Color(0xFFFFD54F), topLeft = Offset(center.x - headRadius * 0.65f, hatCenterY + headRadius * 0.02f), size = Size(headRadius * 1.3f, headRadius * 0.12f))
            drawRect(color = Color(0xFF424242), topLeft = Offset(center.x - headRadius * 0.05f, hatCenterY - headRadius * 0.75f), size = Size(headRadius * 0.1f, headRadius * 0.35f))

            val propCenter = Offset(center.x, hatCenterY - headRadius * 0.75f)
            rotate(angle, propCenter) {
                drawOval(color = Color(0xFF00E5FF), topLeft = Offset(propCenter.x - headRadius * 1.1f, propCenter.y - headRadius * 0.15f), size = Size(headRadius * 2.2f, headRadius * 0.3f))
                drawCircle(color = Color(0xFFFFEA00), radius = headRadius * 0.18f, center = propCenter)
            }
        }
    }
}

@Composable
fun CatAstronautSticker(modifier: Modifier = Modifier) {
    val infiniteTransition = rememberInfiniteTransition(label = "planet")
    val angle by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 360f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 3000, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "angle"
    )

    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.52f)
            val headRadius = size.width * 0.28f

            val pathLeft = Path().apply {
                moveTo(center.x - headRadius * 0.8f, center.y - headRadius * 0.4f)
                lineTo(center.x - headRadius * 0.95f, center.y - headRadius * 1.25f)
                lineTo(center.x - headRadius * 0.2f, center.y - headRadius * 0.85f)
                close()
            }
            val pathRight = Path().apply {
                moveTo(center.x + headRadius * 0.8f, center.y - headRadius * 0.4f)
                lineTo(center.x + headRadius * 0.95f, center.y - headRadius * 1.25f)
                lineTo(center.x + headRadius * 0.2f, center.y - headRadius * 0.85f)
                close()
            }
            drawPath(pathLeft, Color(0xFFCFD8DC))
            drawPath(pathRight, Color(0xFFCFD8DC))

            val innerLeft = Path().apply {
                moveTo(center.x - headRadius * 0.7f, center.y - headRadius * 0.5f)
                lineTo(center.x - headRadius * 0.85f, center.y - headRadius * 1.1f)
                lineTo(center.x - headRadius * 0.3f, center.y - headRadius * 0.8f)
                close()
            }
            val innerRight = Path().apply {
                moveTo(center.x + headRadius * 0.7f, center.y - headRadius * 0.5f)
                lineTo(center.x + headRadius * 0.85f, center.y - headRadius * 1.1f)
                lineTo(center.x + headRadius * 0.3f, center.y - headRadius * 0.8f)
                close()
            }
            drawPath(innerLeft, Color(0xFFF8BBD0))
            drawPath(innerRight, Color(0xFFF8BBD0))

            drawCircle(color = Color(0xFFECEFF1), radius = headRadius, center = center)

            drawCircle(color = Color(0xFF00E676), radius = headRadius * 0.16f, center = Offset(center.x - headRadius * 0.4f, center.y - headRadius * 0.15f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.08f, center = Offset(center.x - headRadius * 0.4f, center.y - headRadius * 0.15f))

            drawCircle(color = Color(0xFF00E676), radius = headRadius * 0.16f, center = Offset(center.x + headRadius * 0.4f, center.y - headRadius * 0.15f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.08f, center = Offset(center.x + headRadius * 0.4f, center.y - headRadius * 0.15f))

            drawCircle(color = Color(0xFFFF80AB), radius = headRadius * 0.08f, center = Offset(center.x, center.y + headRadius * 0.12f))

            drawLine(Color(0xFF78909C), Offset(center.x - headRadius * 0.3f, center.y + headRadius * 0.2f), Offset(center.x - headRadius * 1.1f, center.y + headRadius * 0.1f), strokeWidth = 3f)
            drawLine(Color(0xFF78909C), Offset(center.x - headRadius * 0.3f, center.y + headRadius * 0.3f), Offset(center.x - headRadius * 1.0f, center.y + headRadius * 0.35f), strokeWidth = 3f)

            drawLine(Color(0xFF78909C), Offset(center.x + headRadius * 0.3f, center.y + headRadius * 0.2f), Offset(center.x + headRadius * 1.1f, center.y + headRadius * 0.1f), strokeWidth = 3f)
            drawLine(Color(0xFF78909C), Offset(center.x + headRadius * 0.3f, center.y + headRadius * 0.3f), Offset(center.x + headRadius * 1.0f, center.y + headRadius * 0.35f), strokeWidth = 3f)

            drawCircle(color = Color(0x6680DEEA), radius = headRadius * 1.35f, center = center)
            drawCircle(color = Color(0xFF00E5FF), radius = headRadius * 1.35f, center = center, style = Stroke(width = 6f))

            rotate(angle, center) {
                drawCircle(color = Color(0xFFFFEA00), radius = 10f, center = Offset(center.x + headRadius * 1.55f, center.y))
            }
        }
    }
}

@Composable
fun PandaProSticker(modifier: Modifier = Modifier) {
    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.52f)
            val headRadius = size.width * 0.30f

            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.42f, center = Offset(center.x - headRadius * 0.85f, center.y - headRadius * 0.8f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.42f, center = Offset(center.x + headRadius * 0.85f, center.y - headRadius * 0.8f))

            drawCircle(color = Color.White, radius = headRadius, center = center)
            drawCircle(color = Color(0xFFE0E0E0), radius = headRadius, center = center, style = Stroke(width = 3f))

            drawOval(color = Color(0xFF212121), topLeft = Offset(center.x - headRadius * 0.75f, center.y - headRadius * 0.45f), size = Size(headRadius * 0.6f, headRadius * 0.5f))
            drawOval(color = Color(0xFF212121), topLeft = Offset(center.x + headRadius * 0.15f, center.y - headRadius * 0.45f), size = Size(headRadius * 0.6f, headRadius * 0.5f))

            drawOval(color = Color(0xFF424242), topLeft = Offset(center.x - headRadius * 0.2f, center.y + headRadius * 0.1f), size = Size(headRadius * 0.4f, headRadius * 0.25f))

            drawRoundRect(color = Color(0xFF111111), topLeft = Offset(center.x - headRadius * 0.85f, center.y - headRadius * 0.4f), size = Size(headRadius * 0.75f, headRadius * 0.5f), cornerRadius = CornerRadius(12f, 12f))
            drawRoundRect(color = Color(0xFF111111), topLeft = Offset(center.x + headRadius * 0.10f, center.y - headRadius * 0.4f), size = Size(headRadius * 0.75f, headRadius * 0.5f), cornerRadius = CornerRadius(12f, 12f))
            drawRect(color = Color(0xFF111111), topLeft = Offset(center.x - headRadius * 0.15f, center.y - headRadius * 0.25f), size = Size(headRadius * 0.3f, headRadius * 0.1f))

            drawLine(Color.White, Offset(center.x - headRadius * 0.7f, center.y - headRadius * 0.3f), Offset(center.x - headRadius * 0.4f, center.y - headRadius * 0.05f), strokeWidth = 4f)
            drawLine(Color.White, Offset(center.x + headRadius * 0.25f, center.y - headRadius * 0.3f), Offset(center.x + headRadius * 0.55f, center.y - headRadius * 0.05f), strokeWidth = 4f)
        }
    }
}

@Composable
fun BearCrownSticker(modifier: Modifier = Modifier) {
    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.55f)
            val headRadius = size.width * 0.30f

            drawCircle(color = Color(0xFF795548), radius = headRadius * 0.4f, center = Offset(center.x - headRadius * 0.8f, center.y - headRadius * 0.75f))
            drawCircle(color = Color(0xFFD7CCC8), radius = headRadius * 0.22f, center = Offset(center.x - headRadius * 0.8f, center.y - headRadius * 0.75f))

            drawCircle(color = Color(0xFF795548), radius = headRadius * 0.4f, center = Offset(center.x + headRadius * 0.8f, center.y - headRadius * 0.75f))
            drawCircle(color = Color(0xFFD7CCC8), radius = headRadius * 0.22f, center = Offset(center.x + headRadius * 0.8f, center.y - headRadius * 0.75f))

            drawCircle(color = Color(0xFF8D6E63), radius = headRadius, center = center)

            drawOval(color = Color(0xFFD7CCC8), topLeft = Offset(center.x - headRadius * 0.45f, center.y - headRadius * 0.05f), size = Size(headRadius * 0.9f, headRadius * 0.7f))
            drawOval(color = Color(0xFF3E2723), topLeft = Offset(center.x - headRadius * 0.22f, center.y + headRadius * 0.02f), size = Size(headRadius * 0.44f, headRadius * 0.28f))

            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.1f, center = Offset(center.x - headRadius * 0.4f, center.y - headRadius * 0.25f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.1f, center = Offset(center.x + headRadius * 0.4f, center.y - headRadius * 0.25f))

            val crownPath = Path().apply {
                val crownTopY = center.y - headRadius * 1.45f
                val crownBaseY = center.y - headRadius * 0.8f
                moveTo(center.x - headRadius * 0.65f, crownBaseY)
                lineTo(center.x - headRadius * 0.75f, crownTopY)
                lineTo(center.x - headRadius * 0.25f, crownBaseY + headRadius * 0.25f)
                lineTo(center.x, crownTopY - headRadius * 0.1f)
                lineTo(center.x + headRadius * 0.25f, crownBaseY + headRadius * 0.25f)
                lineTo(center.x + headRadius * 0.75f, crownTopY)
                lineTo(center.x + headRadius * 0.65f, crownBaseY)
                close()
            }
            drawPath(crownPath, Color(0xFFFFD54F))

            drawCircle(color = Color(0xFFE53935), radius = headRadius * 0.1f, center = Offset(center.x, center.y - headRadius * 1.35f))
            drawCircle(color = Color(0xFF1E88E5), radius = headRadius * 0.08f, center = Offset(center.x - headRadius * 0.65f, center.y - headRadius * 1.3f))
            drawCircle(color = Color(0xFF1E88E5), radius = headRadius * 0.08f, center = Offset(center.x + headRadius * 0.65f, center.y - headRadius * 1.3f))
        }
    }
}

@Composable
fun FrogPartySticker(modifier: Modifier = Modifier) {
    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.55f)
            val headRadius = size.width * 0.30f

            drawCircle(color = Color(0xFF66BB6A), radius = headRadius * 0.42f, center = Offset(center.x - headRadius * 0.55f, center.y - headRadius * 0.65f))
            drawCircle(color = Color(0xFF66BB6A), radius = headRadius * 0.42f, center = Offset(center.x + headRadius * 0.55f, center.y - headRadius * 0.65f))

            drawCircle(color = Color.White, radius = headRadius * 0.25f, center = Offset(center.x - headRadius * 0.55f, center.y - headRadius * 0.65f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.12f, center = Offset(center.x - headRadius * 0.55f, center.y - headRadius * 0.65f))

            drawCircle(color = Color.White, radius = headRadius * 0.25f, center = Offset(center.x + headRadius * 0.55f, center.y - headRadius * 0.65f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.12f, center = Offset(center.x + headRadius * 0.55f, center.y - headRadius * 0.65f))

            drawOval(color = Color(0xFF66BB6A), topLeft = Offset(center.x - headRadius * 1.1f, center.y - headRadius * 0.6f), size = Size(headRadius * 2.2f, headRadius * 1.4f))

            drawCircle(color = Color(0xFFFF80AB), radius = headRadius * 0.18f, center = Offset(center.x - headRadius * 0.65f, center.y + headRadius * 0.05f))
            drawCircle(color = Color(0xFFFF80AB), radius = headRadius * 0.18f, center = Offset(center.x + headRadius * 0.65f, center.y + headRadius * 0.05f))

            drawArc(color = Color(0xFF1B5E20), startAngle = 20f, sweepAngle = 140f, useCenter = false, topLeft = Offset(center.x - headRadius * 0.5f, center.y - headRadius * 0.2f), size = Size(headRadius * 1.0f, headRadius * 0.7f), style = Stroke(width = 5f))

            val hatPath = Path().apply {
                moveTo(center.x - headRadius * 0.3f, center.y - headRadius * 0.7f)
                lineTo(center.x, center.y - headRadius * 1.6f)
                lineTo(center.x + headRadius * 0.3f, center.y - headRadius * 0.7f)
                close()
            }
            drawPath(hatPath, Color(0xFFAB47BC))
            drawCircle(color = Color(0xFFFFEB3B), radius = headRadius * 0.12f, center = Offset(center.x, center.y - headRadius * 1.6f))
        }
    }
}

@Composable
fun FoxSmartSticker(modifier: Modifier = Modifier) {
    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.55f)
            val headRadius = size.width * 0.30f

            val leftEar = Path().apply {
                moveTo(center.x - headRadius * 0.9f, center.y - headRadius * 0.2f)
                lineTo(center.x - headRadius * 1.0f, center.y - headRadius * 1.3f)
                lineTo(center.x - headRadius * 0.2f, center.y - headRadius * 0.6f)
                close()
            }
            val rightEar = Path().apply {
                moveTo(center.x + headRadius * 0.9f, center.y - headRadius * 0.2f)
                lineTo(center.x + headRadius * 1.0f, center.y - headRadius * 1.3f)
                lineTo(center.x + headRadius * 0.2f, center.y - headRadius * 0.6f)
                close()
            }
            drawPath(leftEar, Color(0xFFE65100))
            drawPath(rightEar, Color(0xFFE65100))

            val headPath = Path().apply {
                moveTo(center.x - headRadius * 1.0f, center.y - headRadius * 0.4f)
                lineTo(center.x + headRadius * 1.0f, center.y - headRadius * 0.4f)
                lineTo(center.x, center.y + headRadius * 0.8f)
                close()
            }
            drawPath(headPath, Color(0xFFEF6C00))

            val whiteCheeks = Path().apply {
                moveTo(center.x - headRadius * 1.0f, center.y - headRadius * 0.1f)
                lineTo(center.x, center.y + headRadius * 0.8f)
                lineTo(center.x + headRadius * 1.0f, center.y - headRadius * 0.1f)
                close()
            }
            drawPath(whiteCheeks, Color(0xFFFFF8E1))

            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.15f, center = Offset(center.x, center.y + headRadius * 0.72f))

            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.3f, center = Offset(center.x - headRadius * 0.4f, center.y - headRadius * 0.1f), style = Stroke(width = 5f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.3f, center = Offset(center.x + headRadius * 0.4f, center.y - headRadius * 0.1f), style = Stroke(width = 5f))
            drawLine(Color(0xFF212121), Offset(center.x - headRadius * 0.1f, center.y - headRadius * 0.1f), Offset(center.x + headRadius * 0.1f, center.y - headRadius * 0.1f), strokeWidth = 5f)

            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.08f, center = Offset(center.x - headRadius * 0.4f, center.y - headRadius * 0.1f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.08f, center = Offset(center.x + headRadius * 0.4f, center.y - headRadius * 0.1f))
        }
    }
}

@Composable
fun PenguinWinterSticker(modifier: Modifier = Modifier) {
    Box(modifier = modifier.size(110.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val center = Offset(size.width / 2f, size.height * 0.55f)
            val headRadius = size.width * 0.30f

            drawCircle(color = Color(0xFF263238), radius = headRadius, center = center)

            drawOval(color = Color.White, topLeft = Offset(center.x - headRadius * 0.75f, center.y - headRadius * 0.5f), size = Size(headRadius * 1.5f, headRadius * 1.3f))

            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.12f, center = Offset(center.x - headRadius * 0.32f, center.y - headRadius * 0.1f))
            drawCircle(color = Color(0xFF212121), radius = headRadius * 0.12f, center = Offset(center.x + headRadius * 0.32f, center.y - headRadius * 0.1f))

            val beak = Path().apply {
                moveTo(center.x - headRadius * 0.2f, center.y + headRadius * 0.05f)
                lineTo(center.x + headRadius * 0.2f, center.y + headRadius * 0.05f)
                lineTo(center.x, center.y + headRadius * 0.35f)
                close()
            }
            drawPath(beak, Color(0xFFFF9800))

            drawArc(color = Color(0xFFD32F2F), startAngle = 180f, sweepAngle = 180f, useCenter = true, topLeft = Offset(center.x - headRadius * 0.85f, center.y - headRadius * 1.2f), size = Size(headRadius * 1.7f, headRadius * 1.1f))

            drawCircle(color = Color.White, radius = headRadius * 0.22f, center = Offset(center.x, center.y - headRadius * 1.25f))
        }
    }
}

@Composable
fun DopamineDogBanner(
    modifier: Modifier = Modifier
) {
    val animal = remember { AnimalStickerType.entries.random() }

    Surface(
        modifier = modifier.fillMaxWidth(),
        color = Color(0xFFFFF3E0),
        shape = RoundedCornerShape(20.dp),
        border = BorderStroke(2.dp, animal.colorAccent),
        shadowElevation = 6.dp
    ) {
        Row(
            modifier = Modifier.padding(12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            AnimalStickerCanvas(type = animal, modifier = Modifier.size(85.dp))

            Spacer(modifier = Modifier.width(8.dp))

            Column(
                modifier = Modifier.weight(1f),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = animal.titlePhrase,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Black,
                    color = animal.colorAccent,
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = animal.subtitle,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color(0xFFBF360C),
                    textAlign = TextAlign.Center
                )
            }
        }
    }
}

@Composable
fun ExplanationDialog(
    explanation: String,
    onDismiss: () -> Unit
) {
    Dialog(onDismissRequest = onDismiss) {
        Card(
            shape = RoundedCornerShape(24.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            elevation = CardDefaults.cardElevation(8.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "💡",
                        fontSize = 24.sp
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "Explicación Paso a Paso",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.primary
                    )
                }

                Spacer(modifier = Modifier.height(16.dp))

                Surface(
                    color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text(
                        text = explanation,
                        style = MaterialTheme.typography.bodyMedium,
                        modifier = Modifier.padding(14.dp),
                        lineHeight = 22.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }

                Spacer(modifier = Modifier.height(20.dp))

                Button(
                    onClick = onDismiss,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text("¡Entendido!")
                }
            }
        }
    }
}
