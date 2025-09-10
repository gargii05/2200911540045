class LoggingMiddleware {
    constructor() {
        this.accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnYXJnaWkwMDAyQGdtYWlsLmNvbSIsImV4cCI6MTc1NzQ5MjUyMSwiaWF0IjoxNzU3NDkxNjIxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZWFhYjM4OTQtYTJlMS00ZGQ4LTkwY2MtZTZhMWNkZjJmYThkIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZ2FyZ2kgdGFyc29saXlhIiwic3ViIjoiZThmZDVjZWQtMjY5Yi00M2ViLWJmMDEtZDAwODU5YTEwYjAzIn0sImVtYWlsIjoiZ2FyZ2lpMDAwMkBnbWFpbC5jb20iLCJuYW1lIjoiZ2FyZ2kgdGFyc29saXlhIiwicm9sbE5vIjoiMjIwMDkxMTU0MDA0NSIsImFjY2Vzc0NvZGUiOiJOV2t0QnUiLCJjbGllbnRJRCI6ImU4ZmQ1Y2VkLTI2OWItNDNlYi1iZjAxLWQwMDg1OWExMGIwMyIsImNsaWVudFNlY3JldCI6IkNwZGp3TmNOc2RZeHhYd0YifQ.xltF6XV8alnVu_AMperkePoSN0WuFvR-byL1lUQJA2M";
        this.authConfig = {
    "email": "gargii0002@gmail.com",
    "name": "gargi tarsoliya",
    "rollNo": "2200911540045",
    "accessCode": "NWktBu",
    "clientID": "e8fd5ced-269b-43eb-bf01-d00859a10b03",
    "clientSecret": "CpdjwNcNsdYxxXwF"
};
        this.baseUrl = "http://20.244.56.144/evaluation-service";
       
        this.authenticate();
    }

    async authenticate() {
        try {
            const response = await fetch(`${this.baseUrl}/auth`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(this.authConfig)
            });

            if (response.ok) {
                const data = await response.json();
                this.accessToken = data.access_token;
                console.log('Authentication successfull');
                return true;
            } else {
                console.error('Authentication failed!:', response.status);
                return false;
            }
        } catch (error) {
            console.error('Authentication error:!', error);
            return false;
        }
    }

    async ensureAuthenticated() {
        if (!this.accessToken) {
            await this.authenticate();
        }
        return this.accessToken !== null;
    }

    async Log(stack, level, packageName, message) {
        try {
           
            const isAuthenticated = await this.ensureAuthenticated();
            if (!isAuthenticated) {
                console.error('Failed to authenticate for logging!');
                return false;
            }

            const logData = {
                stack: stack.toLowerCase(),
                level: level.toLowerCase(),
                package: packageName.toLowerCase(),
                message: message
            };

            const response = await fetch(`${this.baseUrl}/logs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.accessToken}`
                },
                body: JSON.stringify(logData)
            });

            if (response.ok) {
                const result = await response.json();
                console.log('Log sent successfully:', result.message);
                return true;
            } else {
                console.error('Failed to send log:', response.status, await response.text());
               
                if (response.status === 401) {
                    this.accessToken = null;
                    return await this.Log(stack, level, packageName, message);
                }
                return false;
            }
        } catch (error) {
            console.error('Logging error:', error);
            return false;
        }
    }
}


const logger = new LoggingMiddleware();


const Log = (stack, level, packageName, message) => {
    return logger.Log(stack, level, packageName, message);
};


if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Log, LoggingMiddleware };
}


if (typeof window !== 'undefined') {
    window.Log = Log;
    window.LoggingMiddleware = LoggingMiddleware;
}