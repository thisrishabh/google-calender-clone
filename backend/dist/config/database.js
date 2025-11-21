"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.disconnectDatabase = exports.connectDatabase = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
/**
 * Connect to MongoDB database
 * Implements error handling and connection event listeners
 */
const connectDatabase = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            throw new Error('MONGODB_URI is not defined in environment variables');
        }
        // Connect to MongoDB
        await mongoose_1.default.connect(mongoUri);
        console.log('✓ MongoDB connected successfully');
        // Connection event listeners
        mongoose_1.default.connection.on('error', (error) => {
            console.error('MongoDB connection error:', error);
        });
        mongoose_1.default.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected. Attempting to reconnect...');
        });
        mongoose_1.default.connection.on('reconnected', () => {
            console.log('✓ MongoDB reconnected successfully');
        });
    }
    catch (error) {
        console.error('Failed to connect to MongoDB:', error);
        // Exit process with failure
        process.exit(1);
    }
};
exports.connectDatabase = connectDatabase;
/**
 * Disconnect from MongoDB database
 * Useful for graceful shutdown
 */
const disconnectDatabase = async () => {
    try {
        await mongoose_1.default.connection.close();
        console.log('MongoDB connection closed');
    }
    catch (error) {
        console.error('Error closing MongoDB connection:', error);
    }
};
exports.disconnectDatabase = disconnectDatabase;
