package com.bank.compliance.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record MaskRequest(
        @NotBlank(message = "type is required")
        @Pattern(regexp = "account|ifsc", flags = Pattern.Flag.CASE_INSENSITIVE,
                message = "type must be 'account' or 'ifsc'")
        String type,

        @NotBlank(message = "value is required")
        String value
) {
}
