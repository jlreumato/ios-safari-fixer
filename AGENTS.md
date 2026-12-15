# Architecture rules

- Keep Transformador storage private and authorize file reads through the storage policy using authenticated ownership or the server-verified admin role; client-side checks must not grant file access.
- Transformador video metadata reads must expose active rows to ordinary readers and all rows only to verified admins; keep administrator write policies separate so read visibility never grants write access.