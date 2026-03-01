"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwilioService = exports.MockLLMService = void 0;
const twilio_1 = __importDefault(require("twilio"));
class MockLLMService {
    static generateRequestCard(transcript) {
        // Mock logic: simplistic keyword extraction
        const lowerTranscript = transcript.toLowerCase();
        const requestCard = {
            request_type: lowerTranscript.includes('pickup') ? 'pickup' : 'delivery',
            time_window: lowerTranscript.includes('morning') ? 'morning' : 'afternoon',
            dropoff_ok: lowerTranscript.includes('leave it') || lowerTranscript.includes('drop off'),
            address_notes: 'Derived from transcript',
            missing_questions: [],
            priority: lowerTranscript.includes('urgent') ? 'high' : 'medium',
            raw_transcript: transcript
        };
        return requestCard;
    }
    static generateBriefing(card) {
        return `New Request: ${card.request_type.toUpperCase()} | Priority: ${card.priority} | Time: ${card.time_window}`;
    }
}
exports.MockLLMService = MockLLMService;
class TwilioService {
    constructor(config) {
        this.config = config;
        this.client = (0, twilio_1.default)(config.accountSid, config.authToken);
    }
    sendSMS(to, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const message = yield this.client.messages.create({
                    body,
                    from: this.config.phoneNumber,
                    to,
                });
                return message.sid;
            }
            catch (error) {
                console.error('Error sending SMS:', error);
                throw error;
            }
        });
    }
    getVoiceResponse(callbackUrl) {
        const response = new twilio_1.default.twiml.VoiceResponse();
        // Japanese greeting
        response.say({ language: 'ja-JP', voice: 'alice' }, 'お電話ありがとうございます。要件をお話しください。');
        // Record voicemail
        response.record({
            maxLength: 30,
            playBeep: true,
            recordingStatusCallback: callbackUrl,
            recordingStatusCallbackEvent: ['completed']
        });
        response.say({ language: 'ja-JP', voice: 'alice' }, 'ありがとうございました。');
        response.hangup();
        return response.toString();
    }
}
exports.TwilioService = TwilioService;
