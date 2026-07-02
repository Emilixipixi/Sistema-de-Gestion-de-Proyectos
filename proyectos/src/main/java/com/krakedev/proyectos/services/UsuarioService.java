package com.krakedev.proyectos.services;

import java.util.Optional;

import org.mindrot.jbcrypt.BCrypt;
import org.springframework.stereotype.Service;

import com.krakedev.proyectos.entidades.Usuario;
import com.krakedev.proyectos.repositories.UsuarioRepository;

@Service
public class UsuarioService {

    private final UsuarioRepository repository;

    public UsuarioService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public Usuario registrar(Usuario usuario) {
        String hash = BCrypt.hashpw(usuario.getPassword(), BCrypt.gensalt());
        usuario.setPassword(hash);
        return repository.save(usuario);
    }

    public Usuario login(String username, String password) {
        Optional<Usuario> resultado = repository.findByUsername(username);

        if (resultado.isEmpty()) {
            return null;
        }

        Usuario usuario = resultado.get();

        if (!BCrypt.checkpw(password, usuario.getPassword())) {
            return null;
        }

        return usuario;
    }
}