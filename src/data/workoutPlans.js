export const workoutPlans = [
    {
        id: 'strength-upper',
        name: 'Upper Body Power',
        category: 'strength',
        difficulty: 'Intermediate',
        duration: 45,
        calories: 320,
        description: 'Build strength and definition in your chest, back, shoulders, and arms with compound movements.',
        image: '💪',
        color: '#6C3CE1',
        exercises: [
            { name: 'Bench Press', sets: 4, reps: '8-10', rest: 90, muscle: 'Chest' },
            { name: 'Bent Over Row', sets: 4, reps: '8-10', rest: 90, muscle: 'Back' },
            { name: 'Overhead Press', sets: 3, reps: '10-12', rest: 60, muscle: 'Shoulders' },
            { name: 'Pull-ups', sets: 3, reps: '8-12', rest: 60, muscle: 'Back' },
            { name: 'Dumbbell Curl', sets: 3, reps: '12-15', rest: 45, muscle: 'Biceps' },
            { name: 'Tricep Dips', sets: 3, reps: '12-15', rest: 45, muscle: 'Triceps' }
        ]
    },
    {
        id: 'strength-lower',
        name: 'Leg Day Destroyer',
        category: 'strength',
        difficulty: 'Advanced',
        duration: 50,
        calories: 420,
        description: 'Intense lower body workout targeting quads, hamstrings, glutes, and calves.',
        image: '🦵',
        color: '#E14ECE',
        exercises: [
            { name: 'Barbell Squat', sets: 5, reps: '5-8', rest: 120, muscle: 'Quads' },
            { name: 'Romanian Deadlift', sets: 4, reps: '8-10', rest: 90, muscle: 'Hamstrings' },
            { name: 'Bulgarian Split Squat', sets: 3, reps: '10-12', rest: 60, muscle: 'Quads' },
            { name: 'Leg Press', sets: 3, reps: '12-15', rest: 60, muscle: 'Quads' },
            { name: 'Calf Raises', sets: 4, reps: '15-20', rest: 45, muscle: 'Calves' },
            { name: 'Glute Bridge', sets: 3, reps: '12-15', rest: 45, muscle: 'Glutes' }
        ]
    },
    {
        id: 'hiit-burn',
        name: 'HIIT Inferno',
        category: 'hiit',
        difficulty: 'Advanced',
        duration: 30,
        calories: 380,
        description: 'High-intensity intervals designed to torch calories and boost metabolism for hours.',
        image: '🔥',
        color: '#EF4444',
        exercises: [
            { name: 'Burpees', sets: 4, reps: '45s work / 15s rest', rest: 15, muscle: 'Full Body' },
            { name: 'Mountain Climbers', sets: 4, reps: '45s work / 15s rest', rest: 15, muscle: 'Core' },
            { name: 'Jump Squats', sets: 4, reps: '45s work / 15s rest', rest: 15, muscle: 'Legs' },
            { name: 'High Knees', sets: 4, reps: '45s work / 15s rest', rest: 15, muscle: 'Cardio' },
            { name: 'Box Jumps', sets: 3, reps: '40s work / 20s rest', rest: 20, muscle: 'Legs' },
            { name: 'Battle Ropes', sets: 3, reps: '40s work / 20s rest', rest: 20, muscle: 'Arms' }
        ]
    },
    {
        id: 'cardio-endurance',
        name: 'Cardio Blitz',
        category: 'cardio',
        difficulty: 'Beginner',
        duration: 35,
        calories: 300,
        description: 'Perfect for building cardiovascular endurance with low-impact, high-reward exercises.',
        image: '🏃',
        color: '#06B6D4',
        exercises: [
            { name: 'Jump Rope', sets: 3, reps: '3 min', rest: 60, muscle: 'Cardio' },
            { name: 'Rowing Machine', sets: 3, reps: '3 min', rest: 60, muscle: 'Full Body' },
            { name: 'Stair Climber', sets: 2, reps: '5 min', rest: 60, muscle: 'Legs' },
            { name: 'Shadow Boxing', sets: 3, reps: '2 min', rest: 30, muscle: 'Full Body' },
            { name: 'Cycling Sprint', sets: 3, reps: '2 min', rest: 45, muscle: 'Legs' }
        ]
    },
    {
        id: 'yoga-flow',
        name: 'Power Yoga Flow',
        category: 'yoga',
        difficulty: 'Beginner',
        duration: 40,
        calories: 180,
        description: 'Dynamic yoga sequence to improve flexibility, balance, and mental clarity.',
        image: '🧘',
        color: '#10B981',
        exercises: [
            { name: 'Sun Salutation A', sets: 3, reps: '5 breaths', rest: 0, muscle: 'Full Body' },
            { name: 'Warrior I & II Flow', sets: 2, reps: '8 breaths each', rest: 0, muscle: 'Legs' },
            { name: 'Triangle Pose', sets: 2, reps: '8 breaths each side', rest: 0, muscle: 'Core' },
            { name: 'Chair Pose Hold', sets: 3, reps: '30s hold', rest: 15, muscle: 'Legs' },
            { name: 'Pigeon Pose', sets: 2, reps: '60s each side', rest: 0, muscle: 'Hips' },
            { name: 'Savasana', sets: 1, reps: '5 min', rest: 0, muscle: 'Recovery' }
        ]
    },
    {
        id: 'core-crusher',
        name: 'Core Crusher',
        category: 'core',
        difficulty: 'Intermediate',
        duration: 25,
        calories: 200,
        description: 'Targeted core workout for rock-solid abs and improved stability.',
        image: '🎯',
        color: '#F59E0B',
        exercises: [
            { name: 'Plank Hold', sets: 3, reps: '60s hold', rest: 30, muscle: 'Core' },
            { name: 'Russian Twists', sets: 3, reps: '20 total', rest: 30, muscle: 'Obliques' },
            { name: 'Bicycle Crunches', sets: 3, reps: '20 total', rest: 30, muscle: 'Abs' },
            { name: 'Leg Raises', sets: 3, reps: '15', rest: 30, muscle: 'Lower Abs' },
            { name: 'Dead Bug', sets: 3, reps: '12 each side', rest: 30, muscle: 'Core' },
            { name: 'Ab Wheel Rollout', sets: 3, reps: '10-12', rest: 45, muscle: 'Core' }
        ]
    },
    {
        id: 'fullbody-blast',
        name: 'Full Body Blast',
        category: 'fullbody',
        difficulty: 'Intermediate',
        duration: 55,
        calories: 450,
        description: 'Complete full-body workout hitting every major muscle group for maximum results.',
        image: '⚡',
        color: '#8B5CF6',
        exercises: [
            { name: 'Deadlift', sets: 4, reps: '6-8', rest: 120, muscle: 'Full Body' },
            { name: 'Push-ups', sets: 3, reps: '15-20', rest: 45, muscle: 'Chest' },
            { name: 'Dumbbell Lunges', sets: 3, reps: '12 each leg', rest: 60, muscle: 'Legs' },
            { name: 'Lat Pulldown', sets: 3, reps: '10-12', rest: 60, muscle: 'Back' },
            { name: 'Shoulder Lateral Raise', sets: 3, reps: '12-15', rest: 45, muscle: 'Shoulders' },
            { name: 'Farmer\'s Walk', sets: 3, reps: '40m', rest: 60, muscle: 'Full Body' },
            { name: 'Plank', sets: 2, reps: '45s hold', rest: 30, muscle: 'Core' }
        ]
    },
    {
        id: 'hiit-tabata',
        name: 'Tabata Thunder',
        category: 'hiit',
        difficulty: 'Intermediate',
        duration: 20,
        calories: 280,
        description: '20-minute Tabata-style workout — 20 seconds on, 10 seconds off. Maximum burn, minimum time.',
        image: '⏱️',
        color: '#F472D0',
        exercises: [
            { name: 'Squat Jumps', sets: 8, reps: '20s on / 10s off', rest: 10, muscle: 'Legs' },
            { name: 'Push-up to Plank', sets: 8, reps: '20s on / 10s off', rest: 10, muscle: 'Chest' },
            { name: 'Speed Skaters', sets: 8, reps: '20s on / 10s off', rest: 10, muscle: 'Legs' },
            { name: 'V-Ups', sets: 8, reps: '20s on / 10s off', rest: 10, muscle: 'Core' }
        ]
    }
]

export const categories = [
    { id: 'all', name: 'All', icon: '🏋️' },
    { id: 'strength', name: 'Strength', icon: '💪' },
    { id: 'hiit', name: 'HIIT', icon: '🔥' },
    { id: 'cardio', name: 'Cardio', icon: '🏃' },
    { id: 'yoga', name: 'Yoga', icon: '🧘' },
    { id: 'core', name: 'Core', icon: '🎯' },
    { id: 'fullbody', name: 'Full Body', icon: '⚡' }
]
