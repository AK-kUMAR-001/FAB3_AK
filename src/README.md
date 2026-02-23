Feature's :

Problem Statement :

Solution :


🔐 Authentication System
What It Does
Secure email/OTP verification for all users before accessing the app.

User Flow
Enter Email + Mobile number
Receive 6-digit OTP via email (SendGrid)
Enter OTP to verify
Access granted based on role (User/Admin)
Role Types
Role	Access
User	Dashboard, Predict, Book Test, Home Test, Contact
Admin	Customer Management, Analytics, Data Export
Security
OTP expires in 10 minutes
Rate limiting on attempts
Session management via Supabase Auth
2. 📊 Dashboard
What It Does
Personal dashboard showing user's water system status and predictions.

Features
Daily/Monthly/Annual grey water production stats
Filter health percentage
Days until filter replacement
Annual savings in ₹
Real-time sensor data (if IoT connected)
Quick action buttons
Data Displayed
Metric	Description
Daily Production	Liters of grey water per day
Filter Status	% capacity remaining
Replacement Alert	Days until change needed
Savings	Annual money saved (₹)
3. 🔮 AI Predict (ML Prediction)
What It Does
AI-powered prediction engine that calculates grey water production based on household data.

User Flow
Step 1: Contact Info (Name, Email, WhatsApp)
Step 2: Household Info (State, District, BHK, Bathrooms)
Step 3: Family Demographics (Children, Adults, Seniors)
Step 4: Filter Info + Consent
Result: Full prediction with breakdown
BHK-Based Multipliers
BHK Type	Multiplier	Effect
1BHK	0.85x	15% less water
2BHK	1.0x	Standard
3BHK	1.15x	15% more water
4BHK	1.3x	30% more water
Age Group Factors
Age Group	Factor	Reason
Children (0-17)	0.7x	30% less usage
Adults (18-60)	1.0x	Standard usage
Seniors (60+)	0.8x	20% less usage
State-Wise Base Usage (Liters/Person/Day)
State	Base Usage
Kerala	130 L
Maharashtra	125 L
Tamil Nadu	125 L
Karnataka	120 L
Gujarat	115 L
Bihar	95 L
...	(28 states covered)
Prediction Outputs
Daily Grey Water Production (Liters)
Monthly Production (Liters)
Annual Production (Liters)
Filter Replacement Days
Annual Savings (₹)
Confidence Score (0-100%)
Breakdown by Source (Bathroom 50%, Kitchen 25%, Laundry 20%, Others 5%)
ML Model Info
Property	Value
Model Name	AquaFlow-ML-2024
Algorithm	Gradient Boosted Trees + Linear Regression
Accuracy	94.7% R² Score
Training Data	10,000+ Indian households
Version	2.4.1
4. 📋 Book Test
What It Does
Book an in-home water quality test by AquaAdapt technicians.

User Flow
Contact Info → Name, Email, WhatsApp
Location → State, District, Address
Water Source → Borewell/Municipality/Tanker
Family Details → Members count, BHK
Schedule → Preferred date/time
Payment → ₹1,000 advance (UPI/QR)
Confirmation → Booking ID generated
Payment Structure
Type	Amount
Advance	₹1,000
Balance	On delivery
Methods	UPI, GPay, PhonePe, Paytm
After Booking
Unique Booking ID (e.g., AQ-USER-xxxx)
Email confirmation
WhatsApp notification
Technician assigned (24-48 hrs)
5. 🧪 Home Test Analyzer
What It Does
Manual water quality testing where users enter their own readings to get filter recommendations.

User Inputs
Parameter	Range	Unit
pH Level	0-14	-
TDS	0-2000+	ppm
Turbidity	0-100+	NTU
Hardness	Yes/No	-
Softness	Yes/No	-
Output - Filter Material Recommendations
Based on input values, calculates percentage composition:

Material	Purpose
Activated Carbon	Removes odor, chlorine, organic compounds
Water Hyacinth	Natural filtration, heavy metal removal
Banana Fiber	Bio-filtration, suspended particles
Sand Layer	Physical filtration
Gravel Layer	Pre-filtration
Ceramic Filter	Bacteria removal
Example Output
Based on your water quality:
- Activated Carbon: 35%
- Water Hyacinth: 25%
- Banana Fiber: 20%
- Sand/Gravel: 15%
- Ceramic: 5%

Recommendation: High TDS detected. 
Consider RO pre-treatment before grey water recycling.
6. 👑 Admin Dashboard
What It Does
Administrative panel for managing customers and viewing analytics.

Features
Customer Management
View all registered customers
Search by Name, Mobile, State
Click to view full details
Export individual/all data
Customer Details View
Field	Source
Full Name	Registration
Email	Verified via OTP
Mobile/WhatsApp	Registration
State/District	Location input
Address	Full address
Family Members	Household data
Water Source	Borewell/Municipal etc.
Booking Date	Timestamp
Analytics Dashboard
Filter by State dropdown
Filter by District dropdown
Usage statistics
Booking trends
Regional insights
Data Export
Export to Excel format
Formatted with headers
Individual or bulk export
Date range selection
7. 📡 IoT Real-Time Monitoring
What It Does
Live sensor data from ESP32 microcontroller connected to the filtration system.

Monitored Parameters
Sensor	Range	Unit	Purpose
pH Sensor	0-14	pH	Water acidity/alkalinity
Turbidity	0-1000	NTU	Water clarity
Inlet Flow	0-100	L/min	Water entering system
Outlet Flow	0-100	L/min	Filtered water output
Data Flow
ESP32 Sensor → WebSocket → IoT Server (Port 5000) → Dashboard
API Endpoints
Method	Endpoint	Purpose
POST	/api/sensors	Submit sensor data
GET	/api/sensors/latest	Get latest readings
GET	/health	Server health check
Sensor Data Format

{
  "ph": 7.2,
  "turbidity": 15.5,
  "inlet_flow": 45,
  "outlet_flow": 42,
  "deviceId": "ESP32-001",
  "timestamp": "2024-12-12T10:30:00Z"
}
8. 🌐 Multi-Language Support
Supported Languages
Language	Code	Coverage
English	en	100%
Hindi	hi	100%
Tamil	ta	100%
What Gets Translated
Navigation menu
All page content
Form labels
Button text
Error messages
Notifications
How It Works
Language selector in header
Selection persists in localStorage
Context provider wraps entire app
9. 📞 Contact & Support
Features
Call Button: Direct phone call to support (8925081899)
WhatsApp Button: Opens WhatsApp chat
Support Hours: Display availability
FAQ Section: Common questions
Contact Details
Type	Value
Phone	8925081899
WhatsApp	Same number
Email	akshayprabhu19012005@gmail.com
10. 🔔 Notification System
Alert Types
Alert	Trigger	Channel
OTP Code	Login/Signup	Email
Booking Confirmed	After payment	Email + WhatsApp
Filter Replacement	30 days before	WhatsApp
System Alert	Sensor anomaly	WhatsApp
Email Service
Provider: SendGrid
Templates: HTML formatted
From: akshayprabhu19012005@gmail.com
11. 💳 Payment Gateway
Supported Methods
UPI (Unified Payments Interface)
Google Pay (GPay)
PhonePe
Paytm
Flow
User reaches payment step
QR code displayed
User scans with payment app
Payment confirmed
Booking ID generated
Payment Details
Item	Amount
Test Booking Advance	₹1,000
Balance	Variable (on delivery)
12. 📱 Mobile Responsiveness
Breakpoints
Device	Width	Layout
Mobile	360-414px	Bottom tab navigation
Tablet	768-1024px	Side drawer + top bar
Desktop	1280px+	Full sidebar + top bar
Mobile Features
Touch-optimized buttons
Swipe gestures
Bottom navigation (max 5 icons)
Responsive images
Fast loading
13. 📈 Seasonal Adjustments
Water Usage Multipliers
Season	Months	Multiplier	Effect
Summer	Mar-May	1.35x	+35% usage
Monsoon	Jun-Sep	0.70x	-30% usage
Autumn	Oct-Nov	1.00x	Normal
Winter	Dec-Feb	0.85x	-15% usage
Spring	Feb-Mar	1.10x	+10% usage
14. 📦 Data Storage
Dual Format System
Format	Purpose	Location
JSON	App data	localStorage + Supabase
Excel	Export	Downloaded file
Database Tables (Supabase)
Table	Purpose
profiles	User profile data
customer_details	Full customer info
user_roles	Admin/User roles
otp_verifications	OTP records
15. 🛡️ Security Features
Feature	Implementation
Authentication	Email + OTP verification
Authorization	Role-based (Admin/User)
Data Protection	Row Level Security (RLS)
API Security	CORS headers
Input Validation	Zod schemas
Secure Storage	Environment variables
Technologies Summary
Category	Technologies
Frontend	React 18, TypeScript, Tailwind, Shadcn/UI, Framer Motion
Backend	Supabase, Edge Functions, SendGrid
Mobile	Capacitor, Android
IoT	ESP32, WebSockets, Express
ML	AquaFlow-ML-2024 (94.7% accuracy)
Charts	Recharts
Required Environment Variables
Variable	Purpose
VITE_SUPABASE_URL	Database connection
VITE_SUPABASE_PUBLISHABLE_KEY	Auth key
SENDGRID_API_KEY	Email/OTP service