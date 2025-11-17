export class ValidatorCompact {
    validateUsername(username) {
        if (!username || typeof username !== 'string') {
            return false;
        }

        const regex = /^[a-zA-Z](?!.*\d{4})[a-zA-Z0-9_-]*[a-zA-Z]$/;
        
        return regex.test(username);
    }
}
