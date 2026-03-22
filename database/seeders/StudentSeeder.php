<?php

namespace Database\Seeders;


use Illuminate\Database\Seeder;
use App\Models\Student;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        // Create 200 students so your charts look interesting!
        Student::factory()->count(200)->create();
    }
}