// UserBuilder.js
class UserBuilder {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.age = null;
        this.role = "user";
        this.address = null;
        this.phone = null;
        this.preferences = { theme: "light", language: "en" };
    }

    setAge(age) {
        this.age = age;
        return this;
    }

    setRole(role) {
        this.role = role;
        return this;
    }

    setAddress(address) {
        this.address = address;
        return this;
    }

    setPhone(phone) {
        this.phone = phone;
        return this;
    }

    setPreferences(preferences) {
        this.preferences = { ...this.preferences, ...preferences };
        return this;
    }

    build() {
        return {
            name: this.name,
            email: this.email,
            age: this.age,
            role: this.role,
            address: this.address,
            phone: this.phone,
            preferences: this.preferences,
            createdAt: new Date()
        };
    }
}

module.exports = UserBuilder;