# Architecture rules

- Keep Transformador storage private and authorize file reads through the storage policy using authenticated ownership or the server-verified admin role; client-side checks must not grant file access.