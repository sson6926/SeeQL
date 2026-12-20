CO_SOLVE_REASON_MIN = 0.65


def pedagogical_reason(f: dict[str, float]) -> tuple[str, str]:
    if f["is_in_progress"] == 1:
        passed = round(f["problem_best_pass_ratio"] * 100)
        if passed > 0:
            return (
                "Hoàn thành bài đang làm dở",
                f"Bạn đã qua {passed}% test của bài này, làm tiếp cho xong nhé.",
            )
        return (
            "Hoàn thành bài đang làm dở",
            "Bạn đã bắt đầu bài này nhưng chưa qua test nào, quay lại thử cách khác nhé.",
        )
    if f["weak_topic_overlap_ratio"] >= 0.5 and f["prerequisites_met"] == 1:
        return (
            "Khắc phục chủ đề yếu",
            "Chủ đề bạn đang sai nhiều nhưng bài vẫn vừa sức.",
        )
    if f.get("co_solve_score", 0.0) >= CO_SOLVE_REASON_MIN:
        return (
            "Bước tiếp theo trên lộ trình",
            "Nhiều bạn đã giải những bài giống bạn cũng làm tiếp bài này.",
        )
    if f["student_topic_fail_rate"] >= 0.45 and f["difficulty_gap"] <= 0.4:
        return (
            "Củng cố kỹ năng nền",
            "Ôn lại chủ đề còn yếu với một bài có độ khó cân bằng hơn.",
        )
    if f["days_since_last_practice_topic"] >= 10:
        return (
            "Ôn lại chủ đề lâu chưa làm",
            "Đã hơn 10 ngày bạn chưa luyện chủ đề này.",
        )
    if 0.1 <= f["difficulty_gap"] <= 0.65 and f["prerequisites_met"] == 1:
        return (
            "Thử thách nâng trình độ",
            "Bài khó hơn một nấc so với năng lực hiện tại của bạn.",
        )
    return (
        "Phù hợp với năng lực hiện tại",
        "Bài có mức phù hợp cao với năng lực và phong độ của bạn.",
    )