"""Analysis package for IT Skill Demand and Skill Gap Analysis platform."""

from analysis.advanced_pipeline import run_advanced_analytics
from analysis.association import AssociationRuleMiner
from analysis.conditional import ConditionalAnalyzer
from analysis.eda import DatasetEDA, run_eda
from analysis.frequency import FrequencyAnalyzer
from analysis.skill_gap import SkillGapAnalyzer

__all__ = [
    "DatasetEDA",
    "run_eda",
    "FrequencyAnalyzer",
    "AssociationRuleMiner",
    "ConditionalAnalyzer",
    "SkillGapAnalyzer",
    "run_advanced_analytics",
]
