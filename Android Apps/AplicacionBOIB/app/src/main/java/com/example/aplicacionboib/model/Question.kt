package com.example.aplicacionboib.model

data class Question(
    val id: Int,
    val categoria: String,
    val pregunta: String,
    val opciones: List<String>,
    val respuestaCorrecta: Int,
    val explicacion: String? = null
)
