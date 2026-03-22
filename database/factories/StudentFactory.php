<?php

namespace Database\Factories;

use App\Models\Student;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Student>
 */
class StudentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'student_id' => 'STU-' . $this->faker->unique()->numberBetween(1000, 9999),
        'name' => $this->faker->name(),
        'section' => $this->faker->randomElement(['A', 'B', 'C']),
        'gender' => $this->faker->randomElement(['Male', 'Female']),
        'subject' => $this->faker->randomElement(['Math', 'Science', 'English', 'History', 'IT']),
        'grade' => $this->faker->randomFloat(2, 60, 100),
        'semester' => $this->faker->numberBetween(1, 2),
        'school_year' => '2025-2026',
    ];
}
}