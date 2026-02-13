// components/GoogleLoginButton.jsx
import React, { useEffect, useRef, useState } from "react"
import authService from "@/services/authService"
import { loadGoogleScript } from "@/lib/google"

export default function GoogleLoginButton({ onSuccess, buttonOptions }) {
    const containerRef = useRef(null)
    const [error, setError] = useState("")

    useEffect(() => {
        let cancelled = false

        const setup = async () => {
            try {
                await loadGoogleScript()
                const config = await authService.getGoogleOAuthConfig()
                if (!config?.client_id) {
                    if (!cancelled) setError("Google OAuth not configured")
                    return
                }

                const handleCredentialResponse = (response) => {
                    if (response && response.credential) {
                        onSuccess?.(response.credential)
                    }
                }

                window.google.accounts.id.initialize({
                    client_id: config.client_id,
                    callback: handleCredentialResponse,
                })

                if (containerRef.current) {
                    containerRef.current.innerHTML = ""
                    window.google.accounts.id.renderButton(
                        containerRef.current,
                        {
                            theme: "outline",
                            size: "large",
                            type: "standard",
                            shape: "pill",
                            text: "continue_with",
                            logo_alignment: "left",
                            ...buttonOptions,
                        }
                    )
                }
            } catch (err) {
                if (!cancelled) setError("Failed to load Google Sign-In")
            }
        }

        setup()
        return () => {
            cancelled = true
        }
    }, [onSuccess, buttonOptions])

    return (
        <div>
            <div ref={containerRef} />
            {error && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
        </div>
    )
}
