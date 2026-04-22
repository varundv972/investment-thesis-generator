from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas


def generate_pdf():
    file_name = "Investment_Thesis_Report.pdf"

    c = canvas.Canvas(file_name, pagesize=A4)

    c.setFont("Helvetica-Bold", 16)
    c.drawString(100, 800, "Investment Thesis Report")

    c.setFont("Helvetica", 12)
    c.drawString(100, 760, "Recommendation: Hold")
    c.drawString(100, 740, "Overall Score: 74/100")

    c.drawString(100, 700, "Strengths:")
    c.drawString(120, 680, "- Strong product idea")
    c.drawString(120, 660, "- Large market opportunity")
    c.drawString(120, 640, "- Experienced founding team")

    c.drawString(100, 600, "Weaknesses:")
    c.drawString(120, 580, "- Limited traction shown")
    c.drawString(120, 560, "- Weak financial assumptions")
    c.drawString(120, 540, "- Competitive differentiation unclear")

    c.save()

    print(f"PDF Generated Successfully: {file_name}")


if __name__ == "__main__":
    generate_pdf()