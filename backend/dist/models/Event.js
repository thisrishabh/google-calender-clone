"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Event = void 0;
const mongoose_1 = require("mongoose");
/**
 * Mongoose schema for Event
 * Defines structure, validation rules, and default values
 */
const EventSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: [true, 'Event title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
        type: String,
        default: '',
        trim: true,
        maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    startTime: {
        type: Date,
        required: [true, 'Start time is required'],
    },
    endTime: {
        type: Date,
        required: [true, 'End time is required'],
        validate: {
            validator: function (value) {
                return value > this.startTime;
            },
            message: 'End time must be after start time',
        },
    },
    color: {
        type: String,
        default: '#3788d8',
        trim: true,
        match: [/^#[0-9A-Fa-f]{6}$/, 'Color must be a valid hex color code'],
    },
}, {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
});
// Create indexes for better query performance on time-based queries
EventSchema.index({ startTime: 1, endTime: 1 });
/**
 * Event model for MongoDB operations
 * Export for use in controllers and services
 */
exports.Event = (0, mongoose_1.model)('Event', EventSchema);
