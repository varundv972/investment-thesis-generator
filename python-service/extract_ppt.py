from pptx import Presentation
import os
def extract_text_from_ppt(file_path):
    presentation = Presentation(file_path)
    extracted_text = []

    for slide_number, slide in enumerate(presentation.slides, start=1):
        slide_text = f"Slide {slide_number}:\n"

        for shape in slide.shapes:
            if hasattr(shape, "text"):
                slide_text += shape.text + "\n"

        extracted_text.append(slide_text)

    return "\n".join(extracted_text)


if __name__ == "__main__":
    

    uploads_folder = "../backend/uploads"
    files = os.listdir(uploads_folder)

    ppt_files = [file for file in files if file.endswith(".pptx")]

    if not ppt_files:
        print("No PPT file found")
        exit()

    file_path = os.path.join(uploads_folder, ppt_files[-1])
    result = extract_text_from_ppt(file_path)
    print(result)