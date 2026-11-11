import re


def execute_mock(name, args, problem):
    if name == "get_problem":
        return {k:problem[k] for k in ("id","title","statement","public_samples")}
    if name == "get_database_schema":
        return problem["schema"]
    sql = args.sql.strip()
    if name == "check_sql":
        notes = []
        lowered = sql.lower()
        if "join" in lowered:
            notes.append("Kiểm tra khóa JOIN và quan hệ một-nhiều; một dòng bên trái có thể khớp nhiều dòng bên phải.")
        if "count(" in lowered.replace(" ", "") and "group by" not in lowered:
            notes.append("Nếu cần đếm theo nhóm, kiểm tra GROUP BY. Nhận xét này chỉ là heuristic.")
        if "select" not in lowered:
            notes.append("Demo này chỉ hướng dẫn truy vấn SELECT.")
        return {"notes":notes or ["Không thấy dấu hiệu thuộc các heuristic demo; không có nghĩa SQL đúng."],"validated":False}
    match = re.fullmatch(r"select\s+\*\s+from\s+([a-z_]+)(?:\s+limit\s+5)?\s*;?", sql, re.I)
    if not match or match[1].lower() not in problem["public_samples"]:
        return {"supported":False,"message":"Ngoài phạm vi preview mock. Chỉ SELECT * FROM <bảng> [LIMIT 5]. Không thực thi SQL."}
    return {"supported":True,"rows":problem["public_samples"][match[1].lower()][:5],"source":"public_samples"}
