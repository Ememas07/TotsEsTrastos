package com.example.aplicacionboib.data

import android.content.Context
import com.example.aplicacionboib.model.Question
import org.json.JSONArray
import org.json.JSONObject

class QuestionRepository(private val context: Context? = null) {

    fun loadQuestionsFromAssets(fileName: String = "preguntas.json"): List<Question> {
        val ctx = context ?: return emptyList()
        return try {
            val jsonString = ctx.assets.open(fileName).bufferedReader().use { it.readText() }
            parseQuestions(jsonString)
        } catch (e: Exception) {
            e.printStackTrace()
            emptyList()
        }
    }

    fun parseQuestions(jsonString: String): List<Question> {
        val questions = mutableListOf<Question>()
        try {
            val trimmed = jsonString.trim()
            val jsonArray: JSONArray = if (trimmed.startsWith("{")) {
                val rootObj = JSONObject(trimmed)
                when {
                    rootObj.has("preguntas") -> rootObj.getJSONArray("preguntas")
                    rootObj.has("questions") -> rootObj.getJSONArray("questions")
                    rootObj.has("items") -> rootObj.getJSONArray("items")
                    rootObj.has("data") -> rootObj.getJSONArray("data")
                    else -> JSONArray()
                }
            } else if (trimmed.startsWith("[")) {
                JSONArray(trimmed)
            } else {
                return emptyList()
            }

            for (i in 0 until jsonArray.length()) {
                val obj = jsonArray.getJSONObject(i)
                val id = obj.optInt("id", i + 1)

                // Category or Tema
                val categoria = when {
                    obj.has("tema") -> obj.getString("tema")
                    obj.has("categoria") -> obj.getString("categoria")
                    obj.has("category") -> obj.getString("category")
                    else -> "General"
                }

                // Question text
                val pregunta = when {
                    obj.has("pregunta") -> obj.getString("pregunta")
                    obj.has("question") -> obj.getString("question")
                    else -> ""
                }

                // Options list & key index map
                val opciones = mutableListOf<String>()
                val keyToIndexMap = mutableMapOf<String, Int>()

                if (obj.has("opciones")) {
                    parseOpciones(obj.get("opciones"), opciones, keyToIndexMap)
                } else if (obj.has("options")) {
                    parseOpciones(obj.get("options"), opciones, keyToIndexMap)
                }

                // Correct answer index
                val respuestaRaw = when {
                    obj.has("respuesta_correcta") -> obj.get("respuesta_correcta")
                    obj.has("respuestaCorrecta") -> obj.get("respuestaCorrecta")
                    obj.has("correct_answer") -> obj.get("correct_answer")
                    obj.has("correctAnswer") -> obj.get("correctAnswer")
                    else -> 0
                }

                val respuestaCorrectaIndex = parseRespuestaIndex(respuestaRaw, keyToIndexMap)

                // Explanation / Rationale
                val explicacion = when {
                    obj.has("explicacion") -> obj.getString("explicacion")
                    obj.has("explanation") -> obj.getString("explanation")
                    obj.has("justificacion") -> obj.getString("justificacion")
                    else -> null
                }

                if (pregunta.isNotBlank() && opciones.isNotEmpty()) {
                    questions.add(
                        Question(
                            id = id,
                            categoria = categoria,
                            pregunta = pregunta,
                            opciones = opciones,
                            respuestaCorrecta = respuestaCorrectaIndex,
                            explicacion = if (explicacion.isNullOrBlank()) null else explicacion
                        )
                    )
                }
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
        return questions
    }

    private fun parseOpciones(
        rawOpciones: Any,
        outList: MutableList<String>,
        outKeyMap: MutableMap<String, Int>
    ) {
        when (rawOpciones) {
            is JSONArray -> {
                for (j in 0 until rawOpciones.length()) {
                    outList.add(rawOpciones.getString(j))
                }
            }
            is JSONObject -> {
                val keys = rawOpciones.keys()
                val sortedKeys = keys.asSequence().sorted().toList()
                sortedKeys.forEachIndexed { index, key ->
                    outList.add(rawOpciones.getString(key))
                    outKeyMap[key.lowercase()] = index
                }
            }
        }
    }

    private fun parseRespuestaIndex(raw: Any, keyMap: Map<String, Int>): Int {
        return when (raw) {
            is Int -> raw
            is Number -> raw.toInt()
            is String -> {
                val str = raw.trim().lowercase()
                if (keyMap.containsKey(str)) {
                    keyMap[str] ?: 0
                } else {
                    when (str) {
                        "a" -> 0
                        "b" -> 1
                        "c" -> 2
                        "d" -> 3
                        "e" -> 4
                        else -> str.toIntOrNull() ?: 0
                    }
                }
            }
            else -> 0
        }
    }
}
