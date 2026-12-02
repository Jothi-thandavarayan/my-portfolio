import os
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, ListFlowable, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor

email = os.environ.get('VITE_CONTACT_EMAIL', '')
ink, blue = HexColor('#111827'), HexColor('#3730a3')
body = ParagraphStyle('b', fontName='Helvetica', fontSize=9.4, leading=12.6, textColor=ink)
name = ParagraphStyle('n', parent=body, fontName='Helvetica-Bold', fontSize=22, leading=26)
head = ParagraphStyle('h', parent=body, fontName='Helvetica-Bold', fontSize=11.5, textColor=blue, spaceBefore=9, spaceAfter=2)
sub = ParagraphStyle('s', parent=body, fontName='Helvetica-Bold', spaceBefore=4)
S = []
P = lambda t, s=body: S.append(Paragraph(t, s))
def H(t):
    P(t, head); S.append(HRFlowable(width='100%', thickness=.6, color=blue, spaceAfter=3))
def L(items):
    S.append(ListFlowable([Paragraph(i, body) for i in items], bulletType='bullet', bulletFontSize=7, leftIndent=11))
P('JOTHI T', name)
P('Software Developer | Python Developer | Full Stack Development Enthusiast')
P(' | '.join(x for x in ['Kanchipuram, Tamil Nadu, India', '+91 6380327884', email] if x))
P('<a href="https://linkedin.com/in/jothi-thandavarayan-2421b4332">linkedin.com/in/jothi-thandavarayan-2421b4332</a>')
H('Profile')
P('B.Tech Information Technology student with a foundation in programming, web development, databases and software engineering.')
H('Technical Skills')
P('<b>Programming:</b> Python, C (Basic), Java (Basic)')
P('<b>Web and database:</b> HTML, CSS, SQL')
P('<b>Tools:</b> Microsoft Excel, Microsoft Word')
H('Projects')
P('Amirdham Water Bottle Website | <a href="https://amirdhamwaterbottle.netlify.app/">amirdhamwaterbottle.netlify.app</a>', sub)
L(['Responsive website showcasing a water bottle brand and its products.'])
P('Smart Residential Parking Marketplace System | HTML, CSS, SQL', sub)
L(['Responsive residential parking application interface built with HTML and CSS.', 'Structured SQL database, real-time parking tracking, allocation updates and reservation scheduling.'])
P('Sakhi: Menstrual Cycle Phase Prediction Application | Python, Machine Learning', sub)
L(['Machine learning pipeline analysing acoustic features from vocal patterns, with approximately 60% classification accuracy.'])
P('Arduino-Based Smart Touchless Water Tap | Arduino, Ultrasonic Sensors, Servo Motors', sub)
L(['Contactless, automated water dispensing that reduced potential water wastage by up to 40%.'])
H('Research Publication')
P('"Menstrual Cycle Phase Prediction Using Voice Analysis", Co-Author. IEEE International Conference Digital Library.')
H('Education')
P('<b>B.Tech Information Technology</b>, Adhi College of Engineering &amp; Technology. CGPA: 8.02')
P('<b>HSC</b>, Bharathidaasan Matriculation School, 2023. 67%')
P('<b>SSLC</b>, Bharathidaasan Matriculation School, 2021. 100%')
H('Certifications')
L(['Advanced Technical Training Certification, Novitech', 'Corporate &amp; Human Resource Skills Workshop, Tareega Global Solution Pvt. Ltd.', 'Software Testing &amp; Automation Foundation, Academic Lab Initiative'])
H('Core Competencies and Languages')
P('Verbal and written communication, Agile methodologies, technical writing, team leadership, analytical problem solving.')
P('English (Professional Proficiency), Tamil (Native)')
SimpleDocTemplate('src/assets/resume/Jothi_T_Resume.pdf', pagesize=A4, leftMargin=48, rightMargin=48, topMargin=40, bottomMargin=36, title='Jothi T - Resume', author='Jothi T').build(S)
