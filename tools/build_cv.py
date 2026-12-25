from pathlib import Path
import re
import shutil
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'cv_jeu_shin.pdf'
BACKUP = ROOT / 'cv_archive' / 'cv_jeu_shin_before_redesign.pdf'
if OUT.exists() and not BACKUP.exists():
    BACKUP.parent.mkdir(exist_ok=True)
    shutil.copy2(OUT, BACKUP)

font_dir = ROOT / 'cv_archive' / 'fonts'
font_dir.mkdir(parents=True, exist_ok=True)
pdfmetrics.registerFont(TTFont('ArialCV', str(font_dir / 'Lora-Variable.ttf')))
pdfmetrics.registerFont(TTFont('ArialCVBold', str(font_dir / 'Lora-Bold.ttf')))
pdfmetrics.registerFont(TTFont('CVHeading', str(font_dir / 'SpectralSC-Bold.ttf')))
pdfmetrics.registerFontFamily('ArialCV', normal='ArialCV', bold='ArialCVBold', italic='ArialCV', boldItalic='ArialCVBold')
navy = colors.HexColor('#12253f')
blue = colors.HexColor('#2563a4')
muted = colors.HexColor('#526477')
styles = {
    'name': ParagraphStyle('name', fontName='ArialCVBold', fontSize=27, leading=33, textColor=navy, spaceAfter=6),
    'subtitle': ParagraphStyle('subtitle', fontName='CVHeading', fontSize=10, leading=15, textColor=blue, spaceAfter=7),
    'contact': ParagraphStyle('contact', fontName='ArialCV', fontSize=8, leading=13, textColor=muted, spaceAfter=9),
    'section': ParagraphStyle('section', fontName='CVHeading', fontSize=11, leading=16, textColor=blue, spaceBefore=13, spaceAfter=8, borderColor=colors.HexColor('#cbd9e8'), borderWidth=0, borderPadding=0),
    'body': ParagraphStyle('body', fontName='ArialCV', fontSize=8.6, leading=13.4, textColor=navy, spaceAfter=6),
    'small': ParagraphStyle('small', fontName='ArialCV', fontSize=8.2, leading=12.4, textColor=navy, spaceAfter=7),
    'foot': ParagraphStyle('foot', fontName='ArialCV', fontSize=8, leading=11, textColor=muted),
}
story = []
def p(text, style='body'):
    story.append(Paragraph(text, styles[style]))
def section(title):
    p(title.upper(), 'section')
def entry(text):
    story.append(KeepTogether([Paragraph(text, styles['small']), Spacer(1, 1)]))

p('Jeu Shin', 'name')
p('BATTERY MODELING  /  COMPUTATIONAL MATERIALS', 'subtitle')
p('Integrated Ph.D. student  ·  Sungkyunkwan University  ·  Suwon, South Korea<br/><link href="mailto:jshin01@skku.edu" color="#2563a4">jshin01@skku.edu</link>  ·  <link href="mailto:colorcircle33@gmail.com" color="#2563a4">colorcircle33@gmail.com</link><br/><link href="https://qwerqwer33-3.github.io/J.Shin/" color="#2563a4">qwerqwer33-3.github.io/J.Shin/</link>', 'contact')
section('Research interests')
p('Continuum-scale battery modeling, phase-field modeling, battery degradation, battery processes, and atomistic materials analysis.')
section('Education')
entry('<b>Sungkyunkwan University</b>  |  Mar 2026 - Present<br/>Integrated Ph.D. student, Advanced Materials Science and Engineering<br/>Materials AI Modeling Laboratory; advisor: Prof. Sung Beom Cho')
entry('<b>Hanbat National University</b>  |  Mar 2020 - Aug 2024<br/>B.S. in Mechanical Engineering  ·  GPA: 3.65 / 4.5<br/>Battery System Laboratory; advisor: Prof. Yoon Koo Lee')
section('Research experience')
entry('<b>Graduate Student Researcher</b>  |  Sungkyunkwan University / formerly Ajou University  |  Jan 2026 - Present<br/>Multiscale and multiphysics modeling of battery materials, processes, and performance, spanning continuum and atomistic scales.')
entry('<b>Researcher, part-time contract</b>  |  KAIST  |  Sep 2024 - Dec 2025<br/>Accelerated battery degradation modeling and design optimization considering battery degradation.')
entry('<b>Research Intern</b>  |  KAIST  |  May 2024 - Aug 2024<br/>Battery degradation model development.')
entry('<b>Research Student</b>  |  Hanbat National University  |  Feb 2022 - Feb 2024<br/>Mechanical-electrochemical coupled modeling and battery geometry analysis.')
section('Technical skills')
p('<b>Simulation:</b> COMSOL Multiphysics, MATLAB, VASP, LAMMPS<br/><b>Methods:</b> FEM, FVM, FDM, DEM, DFT, MD<br/><b>Programming and design:</b> Python, CATIA')

story.append(PageBreak())
p('Research output', 'name')
p('JOURNAL ARTICLES  /  PATENT  /  CONFERENCES', 'subtitle')
section('Journal articles  |  2 first-author papers')
p('† Equal contribution; * Corresponding author', 'foot')
entry('Gunhee Park†, Byeong-Jun Ahn†, <b>Jeu Shin</b>, Ki Sang Baek, Il-Seop Jang, Eun-Hye Kim, Junho Bang, Yong Seok Choi, Sung Beom Cho*, Yun Chan Kang*, Jinyoung Chun*. “Thermal expansion-matched glaze frit enables structurally robust and highly conductive NASICON electrolytes for solid-state sodium batteries.” <i>Chemical Engineering Journal</i>, 2027, 185531. <link href="https://doi.org/10.1016/j.cej.2026.185531" color="#2563a4">doi:10.1016/j.cej.2026.185531</link>')
entry('Seungeun Yu†, Jinhyung Kim†, <b>Jeu Shin†</b>, Minseok Kim, Jungmin Lee, Subi Yang, Seungho Lee, San Moon, Seho Sun, Patrick Joohyun Kim, Chanho Kim, Sung Beom Cho*, Junghyun Choi*, Dongsoo Lee*. “Adsorption-regulated interfacial activator for Li-plating-tolerant high-energy-density silicon/graphite anodes.” <i>Chemical Engineering Journal</i>, 2026. <link href="https://doi.org/10.1016/j.cej.2026.184201" color="#2563a4">doi:10.1016/j.cej.2026.184201</link>')
entry('<b>Jeu Shin†</b>, Yoon Koo Lee*. “Multi-scale mechanical-electrochemical coupled modeling of stress generation and its impact on different battery cell geometries.” <i>Journal of Power Sources</i>, 595 (2024), 234064. <link href="https://doi.org/10.1016/j.jpowsour.2024.234064" color="#2563a4">doi:10.1016/j.jpowsour.2024.234064</link>')
entry('Dongeon Lee†, Ungki Lee†, <b>Jeu Shin</b>, Yoon Koo Lee*, Namwoo Kang*. “Multi-scale design optimization for shared autonomous electric vehicle system considering dynamic battery degradation.” Under review.')
section('Patent application')
entry('<b>Jeu Shin</b>, Yoon Koo Lee. “Accelerated Lithium-Ion Battery Degradation Prediction Method Through Control of Side Reaction Rate, Prediction System Utilizing Said Method, and Computer-Readable Recording Medium.” Korean patent application 10-2025-0076896, filed 12 Jun 2025.')
section('Awards')
entry('Excellence Award for Outstanding Research Report Review, HaIM Student Convergence Research Club, Hanbat National University, Jan 2024.<br/>Silver Prize, 12th Creative Concept Design Competition, Hanbat National University, Dec 2020.')

story.append(PageBreak())
p('Conference presentations', 'name')
p('ACADEMIC MEETINGS  /  2023–2026', 'subtitle')
source = (ROOT / 'src/pages/Publications.tsx').read_text(encoding='utf-8')
conference_source = source.split('// Conference Papers', 1)[1].split('// Patents', 1)[0]
for block in re.findall(r'\{\s*title:.*?\}', conference_source, re.S):
    def field(name):
        match = re.search(r'\b' + name + r':\s*"([^"]*)"', block)
        return match.group(1) if match else ''
    authors_match = re.search(r'authors:\s*\[(.*?)\]', block, re.S)
    authors = ', '.join(re.findall(r'"([^"]+)"', authors_match.group(1))) if authors_match else ''
    authors = escape(authors).replace('Jeu Shin', '<b>Jeu Shin</b>')
    entry(f'{authors}. “{escape(field("title"))}.” <i>{escape(field("venue"))}</i>, {escape(field("year"))}.')

def footer(canvas, doc):
    canvas.setFillColor(navy)
    canvas.rect(0, A4[1]-13, A4[0], 13, stroke=0, fill=1)
    canvas.setFillColor(blue)
    canvas.rect(0, A4[1]-13, 105, 13, stroke=0, fill=1)
    canvas.setStrokeColor(colors.HexColor('#dbe5f0'))
    canvas.line(doc.leftMargin, 38, A4[0]-doc.rightMargin, 38)
    canvas.setFont('ArialCV', 8)
    canvas.setFillColor(muted)
    canvas.drawString(doc.leftMargin, 25, 'JEU SHIN  |  CURRICULUM VITAE')
    canvas.drawRightString(A4[0]-doc.rightMargin, 25, str(doc.page))

doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=52, rightMargin=52, topMargin=45, bottomMargin=53, title='Jeu Shin - Curriculum Vitae', author='Jeu Shin')
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(f'Created {OUT}; original preserved at {BACKUP}')
