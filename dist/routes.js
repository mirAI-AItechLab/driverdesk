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
const express_1 = __importDefault(require("express"));
const services_1 = require("./services");
const router = express_1.default.Router();
// Configuration
const config = {
    accountSid: process.env.TWILIO_ACCOUNT_SID || '',
    authToken: process.env.TWILIO_AUTH_TOKEN || '',
    phoneNumber: process.env.TWILIO_PHONE_NUMBER || '',
    driverPhone: process.env.DRIVER_PHONE || '',
    publicBaseUrl: process.env.PUBLIC_BASE_URL || ''
};
const twilioService = new services_1.TwilioService(config);
// In-memory store for debug
let latestRequestCard = null;
// Health Check
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});
// Debug Latest Request Card
router.get('/debug/latest', (req, res) => {
    res.status(200).json(latestRequestCard || { message: 'No request card generated yet' });
});
// 1) POST /voice/incoming
router.post('/voice/incoming', (req, res) => {
    const callbackUrl = `${config.publicBaseUrl}/voice/recording-callback`;
    const twiml = twilioService.getVoiceResponse(callbackUrl);
    res.type('text/xml');
    res.send(twiml);
});
// 2) POST /voice/recording-callback
router.post('/voice/recording-callback', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { RecordingUrl, CallSid, transcript, Transcript } = req.body;
        // Determine transcript: manual override or default
        const effectiveTranscript = transcript || Transcript || 'Voicemail received. Transcript unavailable in MVP.';
        // Generate Request Card
        const requestCard = services_1.MockLLMService.generateRequestCard(effectiveTranscript);
        // Add audio url to notes if available
        if (RecordingUrl) {
            requestCard.address_notes += ` | Audio: ${RecordingUrl}`;
        }
        // Store for debug
        latestRequestCard = requestCard;
        // Generate Briefing
        const briefing = services_1.MockLLMService.generateBriefing(requestCard);
        // Send SMS
        if (config.driverPhone) {
            // Send SMS asynchronously to not block response
            twilioService.sendSMS(config.driverPhone, briefing).catch(err => {
                console.error('Failed to send SMS:', err);
            });
        }
        res.status(200).end();
    }
    catch (error) {
        console.error('Error in recording callback:', error);
        res.status(500).send('Internal Server Error');
    }
}));
exports.default = router;
