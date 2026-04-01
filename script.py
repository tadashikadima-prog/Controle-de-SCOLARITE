import pandas as pd
import json
import os

excel_path = r"C:\Users\CTRL TECH\Documents\Controle de scolarite\students.xlsx"
excel_name = os.path.basename(excel_path)  # gets 'students.xlsx'

# Read Excel without header
df = pd.read_excel(excel_path, header=None)

# Names: column C (index 2), from row 3 down
names = df.iloc[2:, 2].tolist()

# Decisions: column AM (index 38), from row 3 down
decisions = df.iloc[2:, 38].tolist()

# Create JSON safely
students_json = []
for name, decision in zip(names, decisions):
    student = {
        "Noms": str(name) if pd.notna(name) else "",
        "Decision": str(decision) if pd.notna(decision) else ""
    }
    students_json.append(student)

# Save JSON with Excel file name included
output = {
    "excelFileName": excel_name,
    "students": students_json
}

with open("students.json", "w", encoding="utf-8") as f:
    json.dump(output, f, indent=4, ensure_ascii=False)

print("JSON with decisions and Excel file name created!")