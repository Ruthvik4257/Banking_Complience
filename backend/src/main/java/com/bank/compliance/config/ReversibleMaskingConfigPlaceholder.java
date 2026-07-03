package com.bank.compliance.config;

import org.springframework.context.annotation.Configuration;

/**
 * Documented configuration placeholder for a reversible-only-with-key masking mechanism.
 *
 * <p>When {@code compliance.masking.reversible-enabled=true}, masked values could theoretically
 * be restored using a configured encryption key. This feature is NOT implemented in PS-19 —
 * only forward (one-way) masking is active. Enable only after security review and HSM integration.</p>
 *
 * <pre>
 * compliance.masking.reversible-enabled=false
 * compliance.masking.reversible-key-ref=${VAULT_MASKING_KEY_REF:}
 * </pre>
 */
@Configuration
public class ReversibleMaskingConfigPlaceholder {
    // Intentionally empty — documented flag placeholder only.
}
