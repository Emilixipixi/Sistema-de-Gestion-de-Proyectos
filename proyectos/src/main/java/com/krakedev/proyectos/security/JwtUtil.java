package com.krakedev.proyectos.security;

import java.util.Date;

import org.springframework.stereotype.Component;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;

@Component
public class JwtUtil {

    private final String secret = "krakedev_proyectos_secret_2024";
    private final long expiracion = 3600000;

    public String generarToken(String username, String rol) {
        Algorithm algoritmo = Algorithm.HMAC256(secret);

        return JWT.create()
                .withSubject(username)
                .withClaim("rol", rol)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + expiracion))
                .sign(algoritmo);
    }

    public DecodedJWT validarToken(String token) {
        Algorithm algoritmo = Algorithm.HMAC256(secret);
        return JWT.require(algoritmo).build().verify(token);
    }

    public String obtenerUsername(String token) {
        return validarToken(token).getSubject();
    }

    public String obtenerRol(String token) {
        return validarToken(token).getClaim("rol").asString();
    }
}