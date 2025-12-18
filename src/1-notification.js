// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below

class Notification {
    constructor(recipient, message, timestamp) {
        this.recipient = recipient;
        this.message = message;
        this.timestamp = timestamp;
    }
    send() {
        return `Sending notification to ${this.recipient}: ${this.message}`
    }
    getFormattedTimestamp() {
        return (new Date('2025-12-18').toString());
    }
}
const notification = new Notification("user@example.com", "Hello!");
console.log(notification.recipient); // "user@example.com"  //getFormattedTimestamp() - returns the timestamp formatted as "MM/DD/YYYY" (e.g., new Date('2024-03-15') becomes "03/15/2024"
console.log(notification.message); // "Hello!"
console.log(notification.timestamp); // Date object
console.log(notification.send()); // "Sending notification to user@example.com: Hello!"
console.log(notification.getFormattedTimestamp()); // "03/15/2024" (depends on current date)

class EmailNotification extends Notification {
    constructor(recipient, message, timestamp, subject) {
        super(recipient, message, timestamp)
        this.subject = subject;
    }
    send() {
        return `Sending email to ${this.recipient} with subject ${this.subject}: ${this.message}`
    }
}
const email = new EmailNotification("user@example.com", "Your order has shipped!", "Order Update");
console.log(email);
// EmailNotification { recipient: "user@example.com", message: "Your order has shipped!", timestamp: Date, subject: "Order Update" }
console.log(email.send()); // "Sending email to user@example.com with subject 'Order Update': Your order has shipped!"
console.log(email.getFormattedTimestamp()); // Uses inherited method



class PushNotification extends Notification {
    constructor(recipient, message, timestamp, appName, badge) {
        super(recipient, message, timestamp)
        this.appName = appName;
        this.badge = badge;
    }
    send() {
        `Sending push from ${this.appName} to ${this.recipient}: ${this.message} (Badge: ${this.badge})`
    }
}
const push = new PushNotification("device_token_123", "You have a new message!", "ChatApp", 5);
console.log(push);
// PushNotification { recipient: "device_token_123", message: "You have a new message!", timestamp: Date, appName: "ChatApp", badge: 5 }
console.log(push.send());
// "Sending push from ChatApp to device_token_123: You have a new message! (Badge: 5)"

const test = () => {
    const email = new EmailNotification("user@example.com", "Welcome to our platform!", "Welcome");
    const push = new PushNotification("device_token", "New message received", "ChatApp", 3);

    const notifications = [email, push];

    // Polymorphism: same method call, different behavior
    notifications.forEach(notification => {
        console.log(notification.send());
    });
}
/*
Output:
"Sending email to user@example.com with subject 'Welcome': Welcome to our platform!"
"Sending push from ChatApp to device_token: New message received (Badge: 3)"
*/


module.exports = { Notification, EmailNotification, PushNotification };
