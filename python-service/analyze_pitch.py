def generate_investment_analysis():
    analysis = {
        "Problem Statement": 8,
        "Solution/Product": 9,
        "Market Opportunity": 7,
        "Business Model": 8,
        "Competitive Landscape": 6,
        "Team": 8,
        "Traction/Milestones": 5,
        "Financial Projections": 6,
        "Clarity & Presentation": 9,

        "Overall Score": 74,
        "Recommendation": "Hold",

        "Strengths": [
            "Strong product idea",
            "Large market opportunity",
            "Experienced founding team"
        ],

        "Weaknesses": [
            "Limited traction shown",
            "Weak financial assumptions",
            "Competitive differentiation unclear"
        ]
    }

    return analysis


if __name__ == "__main__":
    result = generate_investment_analysis()

    for key, value in result.items():
        print(f"{key}: {value}")