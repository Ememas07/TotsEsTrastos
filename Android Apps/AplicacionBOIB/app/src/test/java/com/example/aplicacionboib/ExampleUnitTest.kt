package com.example.aplicacionboib

import com.example.aplicacionboib.data.QuestionRepository
import org.junit.Test
import org.junit.Assert.*

class ExampleUnitTest {
    @Test
    fun testParseQuestionsWithCustomStructure() {
        val json = """
        {
          "titulo": "Banco de 200 Preguntas de Examen - BOIB",
          "preguntas": [
            {
              "id": 1,
              "tema": "Tema 1: Constitución Española de 1978",
              "pregunta": "¿En qué artículo de la CE se reconoce el derecho a la protección de la salud?",
              "opciones": {
                "a": "Artículo 41.",
                "b": "Artículo 43.",
                "c": "Artículo 45.",
                "d": "Artículo 51."
              },
              "respuesta_correcta": "b",
              "explicacion": "El artículo 43 de la CE reconoce el derecho a la protección de la salud."
            }
          ]
        }
        """.trimIndent()

        val repo = QuestionRepository()
        val questions = repo.parseQuestions(json)

        assertEquals(1, questions.size)
        val q = questions[0]
        assertEquals(1, q.id)
        assertEquals("Tema 1: Constitución Española de 1978", q.categoria)
        assertEquals("¿En qué artículo de la CE se reconoce el derecho a la protección de la salud?", q.pregunta)
        assertEquals(4, q.opciones.size)
        assertEquals("Artículo 41.", q.opciones[0])
        assertEquals("Artículo 43.", q.opciones[1])
        assertEquals(1, q.respuestaCorrecta) // "b" -> 1
        assertEquals("El artículo 43 de la CE reconoce el derecho a la protección de la salud.", q.explicacion)
    }
}
