package com.example.aplicaciorepasalex.model

enum class MathTopic(
    val title: String,
    val description: String,
    val badge: String
) {
    POTENCIAS("Potencias y Fracciones", "Exponentes negativos, fraccionarios y simplificación", "x^n"),
    RADICALES("Radicales y Raíces", "Extracción de factores, suma, producto y racionalización", "raiz(x)"),
    LOGARITMOS("Logaritmos", "Cálculo por definición, propiedades y ecuaciones", "log"),
    MEZCLA("Examen Combinado (4º ESO)", "Mezcla de nivel medio-alto de todos los temas", "⚡")
}

enum class Difficulty(val label: String, val pointsMultiplier: Int) {
    MEDIO("Nivel Medio", 100),
    ALTO("Nivel Alto", 200)
}

enum class GameMode(
    val title: String,
    val description: String,
    val iconName: String
) {
    PRACTICA("Práctica Guiada", "Sin prisas. Incluye explicación paso a paso en cada fallo o acierto.", "📖"),
    CONTRARRELOJ("Contrarreloj (90s)", "90 segundos para responder. ¡Rachas de aciertos multiplican tus puntos!", "⏱️"),
    EXAMEN("Examen Express", "10 preguntas seleccionadas de 4º ESO con nota final sobre 10.", "📝")
}

data class Question(
    val id: String,
    val topic: MathTopic,
    val difficulty: Difficulty,
    val prompt: String,
    val mathExpression: String,
    val options: List<String>,
    val correctAnswerIndex: Int,
    val explanation: String
)

data class QuestionResult(
    val question: Question,
    val selectedIndex: Int,
    val isCorrect: Boolean,
    val timeSpentSeconds: Int = 0
)

data class TopicStats(
    val topic: MathTopic,
    var totalAnswered: Int = 0,
    var correctCount: Int = 0
) {
    val accuracyPercentage: Int
        get() = if (totalAnswered > 0) ((correctCount.toDouble() / totalAnswered) * 100).toInt() else 0
}

data class GameSummary(
    val mode: GameMode,
    val topic: MathTopic,
    val totalQuestions: Int,
    val correctAnswers: Int,
    val finalScore: Int,
    val maxStreak: Int,
    val results: List<QuestionResult>
) {
    val gradeOutOf10: Double
        get() = if (totalQuestions > 0) (correctAnswers.toDouble() / totalQuestions) * 10.0 else 0.0

    val gradeTitle: String
        get() = when {
            gradeOutOf10 >= 9.0 -> "¡Sobresaliente! 🌟"
            gradeOutOf10 >= 7.0 -> "¡Notable! 👏"
            gradeOutOf10 >= 5.0 -> "Aprobado 👍"
            else -> "Necesita Repaso 📚"
        }
}
