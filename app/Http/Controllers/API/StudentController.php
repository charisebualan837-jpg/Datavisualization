<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function index()
    {
        // Eloquent ORM: Fetching all students
        $students = Student::all(); 
        
        return response()->json($students);
    }
}