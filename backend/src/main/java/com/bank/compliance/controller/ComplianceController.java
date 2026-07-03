package com.bank.compliance.controller;

import com.bank.compliance.dto.MaskRequest;
import com.bank.compliance.dto.MaskResponse;
import com.bank.compliance.masking.MaskingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/compliance")
@CrossOrigin(origins = "*")
public class ComplianceController {

    private final MaskingService maskingService;

    public ComplianceController(MaskingService maskingService) {
        this.maskingService = maskingService;
    }

    @PostMapping("/mask")
    public ResponseEntity<MaskResponse> mask(@Valid @RequestBody MaskRequest request) {
        String masked = maskingService.mask(request.type(), request.value());
        return ResponseEntity.ok(new MaskResponse(masked));
    }
}
