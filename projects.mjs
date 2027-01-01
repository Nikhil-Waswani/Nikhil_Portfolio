// Each portfolio entry generates both a card and a permanent detail page.
// Set live to a public link or a path relative to the site root. Omit it for source-only projects.
export default [
{
 id:'scamshield',title:'ScamShield AI',page:'ScamShield',group:'AI & ML',type:'Multilingual scam detection',
 repo:'ScamShield-AI',interactive:'Try text scan',tools:['JavaScript','NLP','OCR'],
 summary:'Spot suspicious wording in messages, screenshots and voice notes in English, Urdu and Roman Urdu.',
 intro:'I built ScamShield for ForgeHacks in December 2026. It highlights the words behind a warning so people can see why a message about a job, scholarship or payment looks suspicious.',
 features:[
 ['Read or listen','The full app extracts text from screenshots and transcribes short voice notes. Users can correct the text before running a scan.'],
 ['Explain each warning','A small text classifier and a set of rules check for requests for money or codes, pressure to act quickly and misleading links.'],
 ['Check an offer','The full project can compare company and job details with external sources. The demo on this page only checks text in your browser.']
 ]},
{
 id:'bizstorm', title:'BizStorm', page:'BizStorm', group:'Web', type:'Business simulation game',
 repo:'Vision-Forge-Code', live:'demos/bizstorm/index.html', action:'Play game',
 tools:['JavaScript','Canvas','CSS'],
 summary:'Run a virtual shop, set prices and grow a small business into a six-store town.',
 intro:'How much inventory can a shop afford before it runs out of cash? BizStorm lets players test that decision with a starting budget of Rs. 1,000, a wholesale market and a town full of customers.',
 features:[
 ['A daily balance sheet','Buy stock, set a price and serve customers. The end-of-day report separates revenue from expenses and profit.'],
 ['Changing demand','Weather, advertising and the price of each product influence how customers shop. Players can change course the next day.'],
 ['A growing town','Unlock businesses from a bakery to a funfair, hire staff and upgrade stores. The game saves progress in the browser.']
 ]},
{
 id:'fwscript',title:'FWScript',page:'FWScript',group:'Web',type:'Firewall rule compiler',
 repo:'fwscript-compiler',live:'demos/fwscript/index.html',action:'Live demo',
 tools:['Python','JavaScript','Three.js'],
 summary:'Write firewall rules, inspect each compiler stage and test how the rules handle simulated traffic.',
 intro:'A rule can look right in an editor and still give a surprising result. I built FWScript so a student can follow a rule from the first token to the final decision on a simulated packet.',
 features:[
 ['Inspect the compiler','The dashboard shows tokens, the abstract syntax tree and the intermediate representation for the same policy.'],
 ['Compare the results','An optimizer simplifies the rules. The simulator lets students compare the original policy with the optimized one.'],
 ['Explore in 3D','A Three.js view visualizes compiler stages. The web build runs the Python compiler inside the browser using Pyodide.']
 ]},
{
 id:'medilink',title:'MediLink',page:'Medilinkpro',group:'Mobile',type:'Healthcare app',
 repo:'Medilink',live:'https://mediiliink.netlify.app/',tools:['Flutter','Dart','Firebase'],
 summary:'A consultation app where patients can compare doctors’ opinions, book appointments and chat.',
 intro:'I developed MediLink as a freelance Flutter project. Patients can describe a concern once and compare several responses before choosing a consultation.',
 features:[
 ['Patient profiles','Patients can post a concern under their own name or choose anonymous mode. Responses stay together in one thread.'],
 ['Appointment scheduling','Doctors respond to posts, propose a time and track pending and confirmed appointments from their dashboard.'],
 ['Real-time chat','Once an appointment is confirmed, Firestore keeps the conversation up to date across devices.']
 ]},
{
 id:'air',title:'3-Day AQI Forecaster',page:'AQIPredictor',group:'AI & ML',type:'Air quality forecasting',
 repo:'3days_Weather_pridictor',live:'https://3daysweatherpridictor.streamlit.app/',tools:['Python','scikit-learn','Streamlit'],
 summary:'A three-day air quality forecast for Khairpur, Pakistan, built from hourly pollution and weather readings.',
 intro:'I built a pipeline that turns weather and pollution measurements into an air quality forecast. The Streamlit dashboard shows the next three days for Khairpur.',
 features:[
 ['Collect readings','GitHub Actions schedules hourly requests to OpenWeather. The pipeline stores weather and pollutant features in Firestore.'],
 ['Compare models','The daily training job compares Ridge regression, Random Forest and XGBoost. It selects the model with the lowest root mean squared error.'],
 ['Publish the forecast','Streamlit loads the saved model and scaler to display estimates. The hosted app may take a moment to wake up.']
 ]},
{
 id:'share',title:'HyNik Secure Share',page:'HyNik',group:'Web',type:'Local network sharing',
 repo:'hynik-secure-share',tools:['Node.js','JavaScript','HTML'],
 summary:'Move text, links and files between devices on the same network using a temporary PIN.',
 intro:'HyNik started with a common problem. I wanted to move a link or a file from one device to another without sending it to myself or creating an account.',
 features:[
 ['Write from one device','Add text or files, choose a PIN and create a share on the network board.'],
 ['Read on another','Open the same board, select a share and enter its PIN to preview the content or download the files.'],
 ['Temporary storage','Shares expire by default 30 minutes after their last access. The sender can also remove a share earlier.']
 ]},
{
 id:'attendance',title:'Attendance Checker',page:'Attendance',group:'AI & ML',type:'University portal automation',
 repo:'Attendance_check_backend',tools:['Flask','Playwright','Gemini'],
 summary:'Turn course attendance records from a university portal into totals for classes attended and missed.',
 intro:'Students often need to count individual attendance entries across a course. I built a Flask backend to retrieve the requested subject and return the two numbers students want to see.',
 features:[
 ['Select a subject','The API accepts a student’s portal credentials and the course they want to review.'],
 ['Retrieve the records','Playwright navigates the portal and extracts the attendance table for the chosen subject.'],
 ['Summarize the table','Gemini identifies present and absent entries. The API returns totals for display in a dashboard.']
 ]},
{
 id:'chat',title:'Communicator',page:'ChatApp',group:'Mobile',type:'Real-time messaging',
 repo:'Communicator',live:'https://urduchatbat.netlify.app/',tools:['Flutter','Firebase','Gemini'],
 summary:'Group messaging with an Urdu-speaking AI assistant, voice playback and push notifications.',
 intro:'I wanted Urdu speakers to be able to read or listen to an AI response inside a familiar chat interface. Communicator brings that assistant into a Flutter messaging app.',
 features:[
 ['Public group chat','Users can post, edit or delete their own messages. Firebase synchronizes the conversation across devices.'],
 ['Urdu responses','The AI assistant replies in Urdu. Voice playback offers another way to follow the conversation.'],
 ['Notifications','Firebase Cloud Messaging handles notifications when a user is away from the chat.']
 ]},
{
 id:'news',title:'Fake News Detection',page:'News',group:'AI & ML',type:'Text classification',
 repo:'Fake-News-Detection-System',tools:['Python','NLTK','scikit-learn'],
 summary:'A desktop NLP tool for comparing four machine learning models on labeled news articles.',
 intro:'This Python project explores how different classifiers label the same text. It presents predictions as model outputs, which still need independent fact-checking.',
 features:[
 ['Prepare the text','The preprocessing pipeline cleans article text and converts words and phrases into numerical TF-IDF features.'],
 ['Compare classifiers','The project trains Naive Bayes, logistic regression, Random Forest and a linear support vector machine.'],
 ['Review performance','The Tkinter interface brings together predictions and evaluation metrics including precision, recall and F1 score.']
 ]},
{
 id:'notes',title:'Flutter Text Editor',page:'notepaddetail',group:'Mobile',type:'Android notes app',
 repo:'Note-Pad',download:'app-release.apk',tools:['Flutter','Dart','Local storage'],
 summary:'An offline Android notepad with undo, redo and local file storage.',
 intro:'I built a lightweight notes app to explore how stack data structures support familiar editing controls. Notes stay on the device, so the app also works offline.',
 features:[
 ['Quick notes','Create and manage notes in a simple Flutter interface without registering for an account.'],
 ['Undo and redo','Two stacks track changes. Undo moves an action into redo history, making it possible to restore a previous edit.'],
 ['Local persistence','Dart saves the list of notes to a local file and reads it back when the app opens. The Android build is available as an APK.']
 ]},
{
 id:'mirage',title:'Miracle Mirage',page:'MiracleMirage',group:'Desktop',type:'Desktop chat',
 repo:'Projects/tree/main/Miracale%20mirage/Magic%20Miracales/src',tools:['Java','Swing','Sockets'],
 summary:'A pair of Java desktop chat windows that exchange messages over a socket connection.',
 intro:'I built Miracle Mirage to understand how chat works below the user interface. The project separates a client and a server into two Java programs.',
 features:[
 ['Two endpoints','A server listens for a connection and a separate client connects to it.'],
 ['Message exchange','Input and output streams carry text between the two processes over TCP.'],
 ['Desktop interface','Swing displays chat bubbles and timestamps as users send and receive messages.']
 ]},
{
 id:'wording',title:'Wording',page:'Wording',group:'Desktop',type:'Word guessing game',
 repo:'Projects/blob/main/Wording%20Project/Wording%20game.cpp',tools:['C++','Windows Console'],
 summary:'A console game that challenges players to guess a hidden word one letter at a time.',
 intro:'I built this small C++ game to practice strings and control flow. A hint gives the player a starting point, and each guess reveals a position or spends an attempt.',
 features:[
 ['Random prompts','The program selects a hidden word and displays its length along with a clue.'],
 ['Limited guesses','Each round allows three more guesses than the length of the word. Correct letters reveal one position at a time.'],
 ['Instant feedback','The console uses color to distinguish hits from misses, then offers another round.']
 ]},
{
 id:'dsa',title:'Data Structures Lab',page:'DataStructures',group:'Desktop',type:'Java coursework',
 repo:'DSA-LAB',tools:['Java','Data structures'],
 summary:'Java implementations of linked lists, stacks, queues and graphs from my university labs.',
 intro:'In these lab exercises I implemented common data structures from scratch to see how the choice of representation changes the operations available to a program.',
 features:[
 ['Lists and stacks','Linked nodes and stack operations introduce different ways to insert and remove elements.'],
 ['Queues','Array-based priority queues and linked queues show how the removal order changes with the implementation.'],
 ['Graphs','Graph exercises represent nodes and edges with a matrix and explore connections between vertices.']
 ]},
{
 id:'leads',title:'Freelance Leads',page:'Leads',group:'Web',type:'Freelance workflow',
 repo:'Leads',interactive:'View example',tools:['JSON','Automation'],
 summary:'A structured record of freelance opportunities, company research and follow-up activity.',
 intro:'I use JSON to keep a project idea, its research and the status of each conversation together. The example below shows the structure with fictional companies.',
 features:[
 ['Record an opportunity','Each lead has an ID, a business description, a potential project and the date it was discovered.'],
 ['Track follow-ups','A status and timestamp show when a message was sent. A separate list records who should receive no more messages.'],
 ['Review each run','The execution log records new leads, duplicates, messages sent and errors for each automation run.']
 ]},
{
 id:'portfolio',title:'Developer Portfolio',page:'Portfolio',group:'Web',type:'Personal website',
 repo:'Nikhil_Portfolio',tools:['HTML','CSS','JavaScript'],
 summary:'The site you’re browsing brings together my software projects, live demos and academic research.',
 intro:'I wanted visitors to be able to try a project, read about its design and find the code from the same page. The site works on phones and desktops.',
 features:[
 ['Browse the work','Visitors can filter projects by field and open a separate page for each one. Each page has its own URL.'],
 ['Try a demo','Some apps run directly from the site. Others open a hosted app or offer an Android download.'],
 ['Update the site','A shared template generates the pages from one project list. Netlify can serve the checked-in HTML directly from the repository root.']
 ]}
]
