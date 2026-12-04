#!/usr/bin/env python3
"""proAM CLASSIC v1.1 — bounded Word presentation renderer.

Reformats an evidence-qualified, already authored RTS DOCX using the
existing Resume * paragraph styles. Does NOT select evidence, rewrite content,
approve a candidate, generate a receipt, or send to an ATS.

Usage:
    python render_proam_classic.py input.docx output.docx

After rendering: run the docx/PDF visual QA workflow, inspect *all* pages,
compare the paragraph inventory, and obtain CP5 candidate acceptance.
"""
from __future__ import annotations
import argparse
from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

NAVY=RGBColor(28,51,72)
DEEP=RGBColor(29,56,76)
BLUE=RGBColor(49,88,112)
MUTED=RGBColor(91,103,113)
FONT='Liberation Sans'  # Word-compatible sans fallback for the web specimen.

SPEC={
 'Normal':(9.1,False,NAVY,0,3.2,1.11,False),
 'Resume Name':(22,True,NAVY,0,2,1.0,True),
 'Resume Tagline':(9,True,BLUE,0,3,1.08,True),
 'Resume Contact':(8.9,False,MUTED,0,9,1.08,True),
 'Resume Section':(10.3,True,NAVY,7,4.5,1.08,True),
 'Resume Role':(9.6,True,DEEP,6.5,2.2,1.09,True),
 'Resume Intro':(9,False,DEEP,1,4,1.12,True),
 'Resume Bullet':(9,False,NAVY,0,2.6,1.11,False),
 'Resume Skill':(9,False,NAVY,0,2.8,1.13,False),
 'Resume Education':(9,False,NAVY,0,2.5,1.11,False),
 'Resume Compact':(9,False,NAVY,0,2.5,1.11,False),
}
REQUIRED={'Resume Name','Resume Tagline','Resume Contact','Resume Section',
          'Resume Role','Resume Intro','Resume Bullet'}

def decorate(doc):
    sec=doc.sections[0]
    sec.top_margin=Inches(.56)
    sec.bottom_margin=Inches(.53)
    sec.left_margin=Inches(.70)
    sec.right_margin=Inches(.70)
    available={p.style.name for p in doc.paragraphs}
    missing=REQUIRED-available
    if missing: raise ValueError('Presentation HOLD: missing source role styles: '+', '.join(sorted(missing)))
    unknown=[p.style.name for p in doc.paragraphs if p.style.name not in SPEC]
    if unknown: raise ValueError('Presentation HOLD: unclassified paragraph style(s): '+', '.join(sorted(set(unknown))))
    for name,(size,bold,color,before,after,line,keep) in SPEC.items():
        st=doc.styles[name]
        st.font.name=FONT
        st.font.size=Pt(size);st.font.bold=bold;st.font.color.rgb=color
        st.paragraph_format.space_before=Pt(before)
        st.paragraph_format.space_after=Pt(after)
        st.paragraph_format.line_spacing=line
        st.paragraph_format.keep_with_next=keep
    for p in doc.paragraphs:
        key=p.style.name;p.paragraph_format.widow_control=True
        if key in ('Resume Name','Resume Tagline','Resume Contact'):
            p.alignment=WD_ALIGN_PARAGRAPH.LEFT
        if key in ('Resume Name','Resume Section'):
            pPr=p._p.get_or_add_pPr()
            border=OxmlElement('w:pBdr')
            edge=OxmlElement('w:bottom')
            edge.set(qn('w:val'),'single');edge.set(qn('w:sz'),'12' if key=='Resume Name' else '6')
            edge.set(qn('w:color'),'B5893F' if key=='Resume Name' else 'D2D7D8')
            edge.set(qn('w:space'),'4')
            border.append(edge);pPr.append(border)
        if key=='Resume Intro':
            pPr=p._p.get_or_add_pPr()
            sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'F7F4ED');pPr.append(sh)
            borders=OxmlElement('w:pBdr')
            edge=OxmlElement('w:left')
            edge.set(qn('w:val'),'single');edge.set(qn('w:sz'),'15')
            edge.set(qn('w:color'),'B5893F');edge.set(qn('w:space'),'7')
            borders.append(edge);pPr.append(borders)
            p.paragraph_format.left_indent=Inches(.13)
            p.paragraph_format.right_indent=Inches(.04)
        if key=='Resume Bullet':
            p.paragraph_format.left_indent=Inches(.13)
            p.paragraph_format.first_line_indent=Inches(-.1)
        for r in p.runs:
            r.font.name=FONT
            r.font.size=None  # inherit type hierarchy from paragraph style

def main():
    cli=argparse.ArgumentParser()
    cli.add_argument('source',type=Path)
    cli.add_argument('output',type=Path)
    a=cli.parse_args()
    if a.source.resolve()==a.output.resolve():raise ValueError('Presentation HOLD: source must remain immutable')
    doc=Document(a.source)
    expected=[p.text for p in doc.paragraphs]
    decorate(doc)
    if [p.text for p in doc.paragraphs]!=expected:raise AssertionError('Unexpected content change')
    doc.core_properties.subject='proAM CLASSIC v1.1 · presentation candidate; human review required'
    doc.save(a.output)
    check=Document(a.output)
    if [p.text for p in check.paragraphs]!=expected:raise AssertionError('Post-save content mismatch')
    print('PRESENTATION_DRAFT: '+str(a.output)+' | paragraphs='+str(len(expected))+' | contract=PC-02-PROAM-CLASSIC v1.1')
    print('CP5 HUMAN REVIEW, PDF RENDER QA AND ATS VALIDATION REMAIN REQUIRED')
if __name__=='__main__':main()
