package com.storecomp.taura.web.rest;

import java.nio.file.*;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.storecomp.taura.domain.User;
import com.storecomp.taura.repository.UserRepository;
import com.storecomp.taura.security.SecurityUtils;

import jakarta.transaction.Transactional;

@RestController
@RequestMapping("/api")
public class ProfileImageResource {

	private UserRepository userRepository;
	
	public ProfileImageResource(UserRepository userRepository) {
		this.userRepository=userRepository;
	}
	
	@PostMapping("/account/profile-image")
	@Transactional
	public String uploadProfileImage(@RequestParam("file") MultipartFile file) throws Exception {

	    String uploadDir = "src/main/resources/static/uploads/profile/";

	    Path uploadPath = Paths.get(uploadDir);

	    if (!Files.exists(uploadPath)) {
	        Files.createDirectories(uploadPath);
	    }

	    String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

	    Path path = uploadPath.resolve(fileName);

	    Files.write(path, file.getBytes());

	    String login = SecurityUtils.getCurrentUserLogin()
	        .orElseThrow(() -> new RuntimeException("User not logged"));

	    User user = userRepository.findOneByLogin(login)
	        .orElseThrow(() -> new RuntimeException("User not found"));

	    user.setImageUrl("http://localhost:8080/uploads/profile/" + fileName);

	    userRepository.save(user);

	    return user.getImageUrl();
	}


}
