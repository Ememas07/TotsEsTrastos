package com.example.aplicaciorepasalex.generator

import com.example.aplicaciorepasalex.model.Difficulty
import com.example.aplicaciorepasalex.model.MathTopic
import com.example.aplicaciorepasalex.model.Question
import kotlin.random.Random

object QuestionGenerator {

    fun generateQuestions(topic: MathTopic, count: Int): List<Question> {
        val pool = mutableListOf<Question>()
        
        when (topic) {
            MathTopic.POTENCIAS -> {
                pool.addAll(getStaticPotenciasQuestions())
                while (pool.size < count) {
                    pool.add(generateRandomPotenciasQuestion(pool.size))
                }
            }
            MathTopic.RADICALES -> {
                pool.addAll(getStaticRadicalesQuestions())
                while (pool.size < count) {
                    pool.add(generateRandomRadicalesQuestion(pool.size))
                }
            }
            MathTopic.LOGARITMOS -> {
                pool.addAll(getStaticLogaritmosQuestions())
                while (pool.size < count) {
                    pool.add(generateRandomLogaritmosQuestion(pool.size))
                }
            }
            MathTopic.MEZCLA -> {
                val p = getStaticPotenciasQuestions().shuffled()
                val r = getStaticRadicalesQuestions().shuffled()
                val l = getStaticLogaritmosQuestions().shuffled()
                val combined = (p + r + l).shuffled().mutableCopy()
                while (combined.size < count) {
                    val nextType = Random.nextInt(3)
                    when (nextType) {
                        0 -> combined.add(generateRandomPotenciasQuestion(combined.size))
                        1 -> combined.add(generateRandomRadicalesQuestion(combined.size))
                        else -> combined.add(generateRandomLogaritmosQuestion(combined.size))
                    }
                }
                pool.addAll(combined)
            }
        }

        return pool.shuffled().take(count)
    }

    private fun <T> List<T>.mutableCopy(): MutableList<T> = this.toMutableList()

    // -------------------------------------------------------------
    // PREGUNTAS ESTÁTICAS SELECCIONADAS DE 4º DE LA ESO
    // -------------------------------------------------------------

    private fun getStaticPotenciasQuestions(): List<Question> {
        return listOf(
            Question(
                id = "p1",
                topic = MathTopic.POTENCIAS,
                difficulty = Difficulty.MEDIO,
                prompt = "Simplifica la siguiente expresión con exponentes negativos:",
                mathExpression = "( 3 / 2 )^(-3)",
                options = listOf("8 / 27", "27 / 8", "-27 / 8", "-8 / 27"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Para eliminar el exponente negativo -3, invertimos la fracción: (3/2)^(-3) = (2/3)^3.\nPaso 2: Elevamos numerador y denominador al cubo: 2^3 / 3^3 = 8 / 27."
            ),
            Question(
                id = "p2",
                topic = MathTopic.POTENCIAS,
                difficulty = Difficulty.ALTO,
                prompt = "Calcula el valor exacto de la potencia con exponente fraccionario:",
                mathExpression = "( 27 / 8 )^(-2/3)",
                options = listOf("4 / 9", "9 / 4", "2 / 3", "-4 / 9"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Invertimos la base para quitar el signo negativo del exponente: (8/27)^(2/3).\nPaso 2: El denominador 3 del exponente indica raíz cúbica: raiz_3(8/27) = 2/3.\nPaso 3: Elevamos al numerador 2: (2/3)^2 = 4/9."
            ),
            Question(
                id = "p3",
                topic = MathTopic.POTENCIAS,
                difficulty = Difficulty.ALTO,
                prompt = "Simplifica aplicando propiedades de potencias:",
                mathExpression = "( 2^(-1) * 3^4 * 2^(-1) ) / ( 2^(-3) * 3^2 )",
                options = listOf("18", "36", "9", "12"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Agrupamos las potencias de igual base en el numerador:\n" +
                        "Base 2: 2^(-1) * 2^(-1) = 2^(-2).\n" +
                        "Base 3: 3^4.\n" +
                        "Paso 2: Restamos los exponentes de la misma base con el denominador:\n" +
                        "Base 2: 2^(-2) / 2^(-3) = 2^(-2 - (-3)) = 2^1 = 2.\n" +
                        "Base 3: 3^4 / 3^2 = 3^(4-2) = 3^2 = 9.\n" +
                        "Paso 3: Producto final = 2 * 9 = 18."
            ),
            Question(
                id = "p4",
                topic = MathTopic.POTENCIAS,
                difficulty = Difficulty.ALTO,
                prompt = "Calcula la potencia de exponente negativo y fraccionario:",
                mathExpression = "( 32 / 243 )^(-3/5)",
                options = listOf("27 / 8", "8 / 27", "9 / 4", "-27 / 8"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Invertimos la base: (243 / 32)^(3/5).\nPaso 2: Raíz quinta de (243/32) = raiz_5(243) / raiz_5(32) = 3 / 2.\nPaso 3: Elevamos al cubo: (3/2)^3 = 27 / 8."
            ),
            Question(
                id = "p5",
                topic = MathTopic.POTENCIAS,
                difficulty = Difficulty.MEDIO,
                prompt = "Simplifica la expresión algebraica con potencias:",
                mathExpression = "[ ( a^(-2) * b^3 )^(-2) ] / ( a^3 * b^(-4) )",
                options = listOf("a / b^2", "a / b", "a^2 / b^3", "1 / (a * b^2)"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Desarrollamos el numerador elevando al exponente -2: (a^(-2))^(-2) * (b^3)^(-2) = a^4 * b^(-6).\nPaso 2: Dividimos entre el denominador (a^3 * b^(-4)):\nExponentes de a: 4 - 3 = 1 -> a^1.\nExponentes de b: -6 - (-4) = -2 -> b^(-2) = 1/b^2.\nPaso 3: Resultado final = a / b^2."
            ),
            Question(
                id = "p6",
                topic = MathTopic.POTENCIAS,
                difficulty = Difficulty.MEDIO,
                prompt = "Calcula la potencia negativa con base negativa:",
                mathExpression = "( -2 / 3 )^(-4)",
                options = listOf("81 / 16", "-81 / 16", "16 / 81", "-16 / 81"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Invertimos la base conservando el signo: (-3 / 2)^4.\nPaso 2: Al estar elevado a un exponente PAR (4), el resultado es POSITIVO.\nPaso 3: (-3)^4 / 2^4 = 81 / 16."
            )
        )
    }

    private fun getStaticRadicalesQuestions(): List<Question> {
        return listOf(
            Question(
                id = "r1",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.MEDIO,
                prompt = "Simplifica la suma y resta de radicales extrayendo factores:",
                mathExpression = "3*raiz(12) - 2*raiz(27) + raiz(75)",
                options = listOf("5*raiz(3)", "6*raiz(3)", "4*raiz(3)", "3*raiz(3)"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Factorizamos los radicandos:\n" +
                        "12 = 2^2 * 3 => raiz(12) = 2*raiz(3) => 3*raiz(12) = 6*raiz(3).\n" +
                        "27 = 3^2 * 3 => raiz(27) = 3*raiz(3) => -2*raiz(27) = -6*raiz(3).\n" +
                        "75 = 5^2 * 3 => raiz(75) = 5*raiz(3).\n" +
                        "Paso 2: Sumamos términos semejantes: 6*raiz(3) - 6*raiz(3) + 5*raiz(3) = 5*raiz(3)."
            ),
            Question(
                id = "r2",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.ALTO,
                prompt = "Extrae todos los factores posibles de la raíz:",
                mathExpression = "raiz_3( 128 * x^7 * y^11 )",
                options = listOf("4 * x^2 * y^3 * raiz_3( 2 * x * y^2 )", "2 * x^2 * y^3 * raiz_3( 4 * x * y^2 )", "4 * x^3 * y^3 * raiz_3( 2 * x * y )", "8 * x^2 * y^3 * raiz_3( x * y^2 )"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Factorizamos 128 = 2^7.\nPaso 2: Dividimos exponentes entre el índice 3:\n" +
                        "2^7: 7/3 = 2 (sale 2^2 = 4) y resto 1 (queda 2^1 = 2 dentro).\n" +
                        "x^7: 7/3 = 2 (sale x^2) y resto 1 (queda x dentro).\n" +
                        "y^11: 11/3 = 3 (sale y^3) y resto 2 (queda y^2 dentro).\n" +
                        "Paso 3: Resultado = 4 * x^2 * y^3 * raiz_3( 2 * x * y^2 )."
            ),
            Question(
                id = "r3",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.ALTO,
                prompt = "Racionaliza y simplifica la siguiente fracción:",
                mathExpression = "6 / ( raiz(5) - raiz(2) )",
                options = listOf("2 * ( raiz(5) + raiz(2) )", "2 * ( raiz(5) - raiz(2) )", "3 * ( raiz(5) + raiz(2) )", "6 * ( raiz(5) + raiz(2) )"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Multiplicamos numerador y denominador por el conjugado (raiz(5) + raiz(2)).\nPaso 2: Numerador = 6 * (raiz(5) + raiz(2)).\nDenominador = (raiz(5))^2 - (raiz(2))^2 = 5 - 2 = 3.\nPaso 3: Simplificamos 6 / 3 = 2.\nResultado = 2 * (raiz(5) + raiz(2))."
            ),
            Question(
                id = "r4",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.ALTO,
                prompt = "Calcula el producto de radicales de distinto índice:",
                mathExpression = "raiz(2) * raiz_3(2) * raiz_6(2)",
                options = listOf("2", "2*raiz(2)", "raiz_3(2)", "4"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Pasamos a exponentes fraccionarios: 2^(1/2) * 2^(1/3) * 2^(1/6).\nPaso 2: Sumamos exponentes con denominador común 6:\n1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 6/6 = 1.\nPaso 3: 2^1 = 2. ¡El producto es exactamente 2!"
            ),
            Question(
                id = "r5",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.MEDIO,
                prompt = "Racionaliza el denominador del tipo monomial:",
                mathExpression = "10 / raiz(5)",
                options = listOf("2*raiz(5)", "5*raiz(2)", "2*raiz(10)", "raiz(5) / 2"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Multiplicamos numerador y denominador por raiz(5).\nPaso 2: (10 * raiz(5)) / (raiz(5) * raiz(5)) = (10*raiz(5)) / 5.\nPaso 3: Dividimos 10 / 5 = 2. Resultado = 2*raiz(5)."
            ),
            Question(
                id = "r6",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.MEDIO,
                prompt = "Expresa en forma de una única potencia con exponente fraccionario:",
                mathExpression = "1 / raiz_5( x^3 )",
                options = listOf("x^(-3/5)", "x^(3/5)", "x^(-5/3)", "x^(-1/5)"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: La raíz quinta en el denominador equivale a x^(3/5) en el denominador.\nPaso 2: Para pasar del denominador al numerador, cambiamos el signo del exponente: x^(-3/5)."
            )
        )
    }

    private fun getStaticLogaritmosQuestions(): List<Question> {
        return listOf(
            Question(
                id = "l1",
                topic = MathTopic.LOGARITMOS,
                difficulty = Difficulty.MEDIO,
                prompt = "Calcula el valor del logaritmo aplicando la definición:",
                mathExpression = "log_2 ( 1 / 32 )",
                options = listOf("-5", "5", "-4", "1/5"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Aplicamos la definición log_b(a) = x <=> b^x = a.\nPaso 2: 2^x = 1 / 32 = 1 / 2^5 = 2^(-5).\nPaso 3: Igualando exponentes: x = -5."
            ),
            Question(
                id = "l2",
                topic = MathTopic.LOGARITMOS,
                difficulty = Difficulty.ALTO,
                prompt = "Calcula el valor del logaritmo con raíz en el argumento:",
                mathExpression = "log_3 ( 27 * raiz(3) )",
                options = listOf("7 / 2", "5 / 2", "3 / 2", "7 / 3"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Expresamos el argumento como potencia de 3:\n" +
                        "27 = 3^3 y raiz(3) = 3^(1/2).\n" +
                        "27 * raiz(3) = 3^3 * 3^(1/2) = 3^(3 + 1/2) = 3^(7/2).\n" +
                        "Paso 2: log_3 ( 3^(7/2) ) = 7 / 2."
            ),
            Question(
                id = "l3",
                topic = MathTopic.LOGARITMOS,
                difficulty = Difficulty.MEDIO,
                prompt = "Sabiendo que log(2) ≈ 0,301 y log(3) ≈ 0,477, calcula log(18):",
                mathExpression = "log( 18 ) = ?",
                options = listOf("1,255", "1,079", "0,954", "1,380"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Descomponemos 18 en factores primos: 18 = 2 * 3^2.\nPaso 2: Aplicamos propiedades de logaritmos:\n" +
                        "log(18) = log(2 * 3^2) = log(2) + log(3^2) = log(2) + 2*log(3).\nPaso 3: Sustituimos valores:\n" +
                        "log(18) ≈ 0,301 + 2 * (0,477) = 0,301 + 0,954 = 1,255."
            ),
            Question(
                id = "l4",
                topic = MathTopic.LOGARITMOS,
                difficulty = Difficulty.ALTO,
                prompt = "Resuelve la siguiente ecuación logarítmica:",
                mathExpression = "log_2 ( x + 6 ) = 5",
                options = listOf("26", "22", "32", "10"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Aplicamos la definición de logaritmo:\n" +
                        "log_2 (x + 6) = 5 <=> x + 6 = 2^5.\nPaso 2: Calculamos 2^5 = 32.\nPaso 3: Despejamos x: x = 32 - 6 = 26."
            ),
            Question(
                id = "l5",
                topic = MathTopic.LOGARITMOS,
                difficulty = Difficulty.ALTO,
                prompt = "Agrupa en un solo logaritmo la expresión:",
                mathExpression = "2 * log(x) - 3 * log(y) + (1/2) * log(z)",
                options = listOf("log [ ( x^2 * raiz(z) ) / y^3 ]", "log [ ( x^2 * z ) / y^3 ]", "log [ ( 2x * raiz(z) ) / 3y ]", "log [ x^2 / ( y^3 * raiz(z) ) ]"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Pasamos coeficientes como exponentes:\n" +
                        "2*log(x) = log(x^2)\n" +
                        "3*log(y) = log(y^3)\n" +
                        "(1/2)*log(z) = log(z^(1/2)) = log(raiz(z))\n" +
                        "Paso 2: Sumas pasan a multiplicación y restas a división:\n" +
                        "log(x^2) + log(raiz(z)) - log(y^3) = log [ ( x^2 * raiz(z) ) / y^3 ]."
            ),
            Question(
                id = "l6",
                topic = MathTopic.LOGARITMOS,
                difficulty = Difficulty.MEDIO,
                prompt = "Calcula la base del logaritmo x en la ecuación:",
                mathExpression = "log_x ( 81 ) = 4",
                options = listOf("3", "9", "4", "2"),
                correctAnswerIndex = 0,
                explanation = "Paso 1: Por definición de logaritmo: x^4 = 81.\nPaso 2: Buscamos un número positivo elevado a 4 que dé 81.\nPaso 3: Como 3^4 = 81, la base x = 3."
            )
        )
    }

    // -------------------------------------------------------------
    // GENERADORES DINÁMICOS ALEATORIOS PARA REPETICIÓN INFINITA
    // -------------------------------------------------------------

    private fun generateRandomPotenciasQuestion(index: Int): Question {
        val type = Random.nextInt(3)
        return when (type) {
            0 -> {
                // (a / b)^(-n)
                val a = Random.nextInt(2, 6)
                var b = Random.nextInt(2, 6)
                while (b == a) b = Random.nextInt(2, 6)
                val n = Random.nextInt(2, 4)
                val numRes = Math.pow(b.toDouble(), n.toDouble()).toInt()
                val denRes = Math.pow(a.toDouble(), n.toDouble()).toInt()

                val correct = "$numRes / $denRes"
                val wrong1 = "$denRes / $numRes"
                val wrong2 = "-$numRes / $denRes"
                val wrong3 = "${numRes * a} / ${denRes * b}"
                val opts = listOf(correct, wrong1, wrong2, wrong3).shuffled()

                Question(
                    id = "dyn_p_$index",
                    topic = MathTopic.POTENCIAS,
                    difficulty = Difficulty.MEDIO,
                    prompt = "Calcula el valor simplificado de la potencia:",
                    mathExpression = "( $a / $b )^(-$n)",
                    options = opts,
                    correctAnswerIndex = opts.indexOf(correct),
                    explanation = "Paso 1: Invertimos la fracción para quitar el signo negativo del exponente: ($b/$a)^$n.\nPaso 2: Elevamos numerador y denominador a $n: $b^$n / $a^$n = $numRes / $denRes."
                )
            }
            1 -> {
                // (a^n / b^m)^(1/p)
                val bases = listOf(2 to 3, 3 to 2, 2 to 5)
                val (baseA, baseB) = bases.random()
                val exp = 2
                val aVal = Math.pow(baseA.toDouble(), exp.toDouble()).toInt()
                val bVal = Math.pow(baseB.toDouble(), exp.toDouble()).toInt()

                val correct = "$baseB / $baseA"
                val wrong1 = "$baseA / $baseB"
                val wrong2 = "${baseB * 2} / $baseA"
                val wrong3 = "$baseB / ${baseA * 2}"
                val opts = listOf(correct, wrong1, wrong2, wrong3).distinct().shuffled()

                Question(
                    id = "dyn_p_$index",
                    topic = MathTopic.POTENCIAS,
                    difficulty = Difficulty.MEDIO,
                    prompt = "Calcula la potencia de exponente fraccionario negativo:",
                    mathExpression = "( $aVal / $bVal )^(-1/2)",
                    options = opts,
                    correctAnswerIndex = opts.indexOf(correct),
                    explanation = "Paso 1: Invertimos la base por el exponente negativo: ($bVal / $aVal)^(1/2).\nPaso 2: El exponente 1/2 equivale a la raíz cuadrada: raiz($bVal / $aVal) = $baseB / $baseA."
                )
            }
            else -> {
                // a^(-x) * a^y / a^z
                val a = listOf(2, 3, 5).random()
                val x = Random.nextInt(1, 4)
                val y = Random.nextInt(4, 7)
                val z = Random.nextInt(1, 3)
                val expFinal = -x + y - z
                val valFinal = Math.pow(a.toDouble(), expFinal.toDouble()).toInt()

                val correct = "$valFinal"
                val wrong1 = "${valFinal * a}"
                val wrong2 = "${valFinal + 2}"
                val wrong3 = "${valFinal / 2}"
                val opts = listOf(correct, wrong1, wrong2, wrong3).distinct().shuffled()

                Question(
                    id = "dyn_p_$index",
                    topic = MathTopic.POTENCIAS,
                    difficulty = Difficulty.ALTO,
                    prompt = "Aplica las propiedades de las potencias de igual base $a:",
                    mathExpression = "( $a^(-$x) * $a^5 ) / $a^$z",
                    options = opts,
                    correctAnswerIndex = opts.indexOf(correct),
                    explanation = "Paso 1: Sumamos exponentes en el numerador: -$x + 5 = ${5 - x}.\nPaso 2: Restamos el exponente del denominador: (${5 - x}) - $z = $expFinal.\nPaso 3: $a^$expFinal = $valFinal."
                )
            }
        }
    }

    private fun generateRandomRadicalesQuestion(index: Int): Question {
        val type = Random.nextInt(2)
        return if (type == 0) {
            // Suma de radicales a*raiz(k) + b*raiz(k) - c*raiz(k)
            val k = listOf(2, 3, 5).random()
            val a = Random.nextInt(2, 5)
            val b = Random.nextInt(2, 5)
            val c = Random.nextInt(1, 3)
            val resCoeff = a + b - c

            val rad1 = a * a * k
            val rad2 = b * b * k
            val rad3 = c * c * k

            val correct = "$resCoeff*raiz($k)"
            val wrong1 = "${resCoeff + 1}*raiz($k)"
            val wrong2 = "${resCoeff - 1}*raiz($k)"
            val wrong3 = "${resCoeff}*raiz(${k * 2})"
            val opts = listOf(correct, wrong1, wrong2, wrong3).distinct().shuffled()

            Question(
                id = "dyn_r_$index",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.MEDIO,
                prompt = "Simplifica la expresión extraiendo factores y agrupando radicales semejantes:",
                mathExpression = "raiz($rad1) + raiz($rad2) - raiz($rad3)",
                options = opts,
                correctAnswerIndex = opts.indexOf(correct),
                explanation = "Paso 1: Factorizamos los radicandos:\n" +
                        "raiz($rad1) = $a*raiz($k)\n" +
                        "raiz($rad2) = $b*raiz($k)\n" +
                        "raiz($rad3) = $c*raiz($k)\n" +
                        "Paso 2: Agrupamos: ($a + $b - $c)*raiz($k) = $resCoeff*raiz($k)."
            )
        } else {
            // Racionalización monomial a / raiz(b)
            val b = listOf(2, 3, 5, 7).random()
            val k = Random.nextInt(2, 6)
            val a = k * b

            val correct = "$k*raiz($b)"
            val wrong1 = "${k * b}*raiz($b)"
            val wrong2 = "$k / raiz($b)"
            val wrong3 = "${k + 1}*raiz($b)"
            val opts = listOf(correct, wrong1, wrong2, wrong3).distinct().shuffled()

            Question(
                id = "dyn_r_$index",
                topic = MathTopic.RADICALES,
                difficulty = Difficulty.MEDIO,
                prompt = "Racionaliza el denominador:",
                mathExpression = "$a / raiz($b)",
                options = opts,
                correctAnswerIndex = opts.indexOf(correct),
                explanation = "Paso 1: Multiplicamos arriba y abajo por raiz($b): ($a * raiz($b)) / (raiz($b) * raiz($b)) = ($a*raiz($b)) / $b.\nPaso 2: Dividimos $a / $b = $k.\nResultado = $k*raiz($b)."
            )
        }
    }

    private fun generateRandomLogaritmosQuestion(index: Int): Question {
        val base = listOf(2, 3, 5, 10).random()
        val exp = Random.nextInt(-4, 5)
        val arg = if (exp >= 0) {
            Math.pow(base.toDouble(), exp.toDouble()).toInt().toString()
        } else {
            "1 / " + Math.pow(base.toDouble(), (-exp).toDouble()).toInt()
        }

        val correct = "$exp"
        val wrong1 = "${exp + 1}"
        val wrong2 = "${if (exp == 0) 1 else -exp}"
        val wrong3 = "${exp - 2}"
        val opts = listOf(correct, wrong1, wrong2, wrong3).distinct().shuffled()

        val baseSub = if (base == 10) "" else "_$base"

        return Question(
            id = "dyn_l_$index",
            topic = MathTopic.LOGARITMOS,
            difficulty = Difficulty.MEDIO,
            prompt = "Calcula el logaritmo aplicando la definición:",
            mathExpression = "log$baseSub ( $arg )",
            options = opts,
            correctAnswerIndex = opts.indexOf(correct),
            explanation = "Paso 1: Aplicamos la definición: $base^x = $arg.\nPaso 2: Como $base elevado a $exp da $arg, el resultado es $exp."
        )
    }
}
