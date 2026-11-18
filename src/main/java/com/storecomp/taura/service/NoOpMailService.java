package com.storecomp.taura.service;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

import tech.jhipster.config.JHipsterProperties;

@Service
@Profile("dev")
public class NoOpMailService extends MailService {

    public NoOpMailService(JHipsterProperties jHipsterProperties) {
        super(jHipsterProperties, null, null, null);
    }

}