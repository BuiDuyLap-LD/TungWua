import React from 'react';
import { Briefcase, GraduationCap, MessageCircle, Plane } from 'lucide-react';
import { LearningGoalId } from '../types/curriculum';

interface GoalIconProps {
  goalId: LearningGoalId;
  className?: string;
}

export const GoalIcon: React.FC<GoalIconProps> = ({ goalId, className = 'w-4 h-4' }) => {
  switch (goalId) {
    case 'work':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'travel':
      return <Plane className={className} aria-hidden="true" />;
    case 'exam':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'daily':
    default:
      return <MessageCircle className={className} aria-hidden="true" />;
  }
};
