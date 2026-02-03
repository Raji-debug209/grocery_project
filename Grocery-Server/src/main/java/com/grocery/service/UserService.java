package com.grocery.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.grocery.entites.User;
import com.grocery.repository.UserRepository;

@Service
public class UserService {

	@Autowired
	private UserRepository userRepository;

	public User registerUser(User user) {
		return userRepository.save(user);
	}
	
	 public Optional<User> login(String email, String password) {
	        return userRepository.findByEmailAndPassword(email, password);
	    }
}
