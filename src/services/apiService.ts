import { Student, Meeting } from '../types';
import { v4 as uuidv4 } from 'uuid';

const mockStudentData: Student[] = [
  {
    "student_name": "Ananya Sharma",
    "meetings": 4,
    "age": 17,
    "class_name": "Mathematics",
    "instructor_name": "Mr. Verma"
  },
  {
    "student_name": "Rohan Mehta",
    "meetings": 3,
    "age": 18,
    "class_name": "Science",
    "instructor_name": "Dr. Bhatia"
  },
  {
    "student_name": "Simran Kaur",
    "meetings": 2,
    "age": 16,
    "class_name": "English",
    "instructor_name": "Ms. D'Souza"
  },
  {
    "student_name": "Aditya Jain",
    "meetings": 5,
    "age": 19,
    "class_name": "Mathematics",
    "instructor_name": "Mr. Verma"
  },
  {
    "student_name": "Neha Patel",
    "meetings": 3,
    "age": 15,
    "class_name": "Science",
    "instructor_name": "Dr. Bhatia"
  },
  {
    "student_name": "Kunal Singh",
    "meetings": 1,
    "age": 20,
    "class_name": "English",
    "instructor_name": "Ms. D'Souza"
  },
  {
    "student_name": "Isha Kapoor",
    "meetings": 2,
    "age": 17,
    "class_name": "Biology",
    "instructor_name": "Dr. Nair"
  },
  {
    "student_name": "Aryan Thakur",
    "meetings": 4,
    "age": 18,
    "class_name": "Chemistry",
    "instructor_name": "Mr. Joshi"
  },
  {
    "student_name": "Priya Desai",
    "meetings": 3,
    "age": 16,
    "class_name": "English",
    "instructor_name": "Ms. D'Souza"
  },
  {
    "student_name": "Rahul Nair",
    "meetings": 2,
    "age": 21,
    "class_name": "Mathematics",
    "instructor_name": "Mr. Verma"
  },
  {
    "student_name": "Sneha Reddy",
    "meetings": 5,
    "age": 19,
    "class_name": "Biology",
    "instructor_name": "Dr. Nair"
  },
  {
    "student_name": "Dev Sharma",
    "meetings": 3,
    "age": 18,
    "class_name": "Physics",
    "instructor_name": "Mr. Sinha"
  },
  {
    "student_name": "Tanya Joshi",
    "meetings": 4,
    "age": 17,
    "class_name": "Science",
    "instructor_name": "Dr. Bhatia"
  },
  {
    "student_name": "Manav Kapoor",
    "meetings": 2,
    "age": 20,
    "class_name": "Chemistry",
    "instructor_name": "Mr. Joshi"
  },
  {
    "student_name": "Megha Malhotra",
    "meetings": 1,
    "age": 15,
    "class_name": "English",
    "instructor_name": "Ms. D'Souza"
  }
];

export const ApiService = {
  getStudents: async (): Promise<Student[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockStudentData);
      }, 300);
    });
  },

  scheduleMeetings: async (selectedDates: Date[]): Promise<Meeting[]> => {
    const students = await ApiService.getStudents();
    
    const sortedStudents = [...students].sort((a, b) => b.age - a.age);
    
    const allMeetings: Meeting[] = [];
    
    const classNames = Array.from(new Set(students.map(s => s.class_name)));
    
    sortedStudents.forEach(student => {
      let remainingMeetings = student.meetings;
      
      const datesCount = selectedDates.length;
      const meetingsPerDate = Math.max(1, Math.ceil(remainingMeetings / datesCount));
      
      const scheduledDateIndices = new Set<number>();
      
      while (remainingMeetings > 0) {
        let bestDateIndex = -1;
        let minMeetingsCount = Infinity;
        
        selectedDates.forEach((date, index) => {
          if (scheduledDateIndices.has(index)) return;
          
          const classCount = allMeetings.filter(m => 
            m.student.class_name === student.class_name && 
            m.date === date.toISOString().split('T')[0]
          ).length;
          
          if (classCount < minMeetingsCount) {
            minMeetingsCount = classCount;
            bestDateIndex = index;
          }
        });
        
        if (bestDateIndex !== -1) {
          const meetingDate = selectedDates[bestDateIndex];
          const dateStr = meetingDate.toISOString().split('T')[0];
          
          const statusOptions: Meeting['status'][] = ['present', 'absent', 'late', 'scheduled'];
          const randomStatus = statusOptions[Math.floor(Math.random() * statusOptions.length)];
          
          const meeting: Meeting = {
            id: uuidv4(),
            student,
            date: dateStr,
            status: randomStatus,
            meetingLink: `https://meet.example.com/${student.student_name.replace(/\s/g, '').toLowerCase()}`
          };
          
          allMeetings.push(meeting);
          scheduledDateIndices.add(bestDateIndex);
          remainingMeetings--;
          
          if (remainingMeetings === 0) break;
          
          if (scheduledDateIndices.size === selectedDates.length) break;
        } else {
          for (let i = 0; i < selectedDates.length && remainingMeetings > 0; i++) {
            if (!scheduledDateIndices.has(i)) {
              const meetingDate = selectedDates[i];
              const dateStr = meetingDate.toISOString().split('T')[0];
              
              const meeting: Meeting = {
                id: uuidv4(),
                student,
                date: dateStr,
                status: 'scheduled',
                meetingLink: `https://meet.example.com/${student.student_name.replace(/\s/g, '').toLowerCase()}`
              };
              
              allMeetings.push(meeting);
              scheduledDateIndices.add(i);
              remainingMeetings--;
            }
          }
          
          if (remainingMeetings > 0) {
            const iterationsNeeded = Math.ceil(remainingMeetings / selectedDates.length);
            for (let iter = 0; iter < iterationsNeeded && remainingMeetings > 0; iter++) {
              for (let i = 0; i < selectedDates.length && remainingMeetings > 0; i++) {
                const meetingDate = selectedDates[i];
                const dateStr = meetingDate.toISOString().split('T')[0];
                
                const meeting: Meeting = {
                  id: uuidv4(),
                  student,
                  date: dateStr,
                  status: 'scheduled',
                  meetingLink: `https://meet.example.com/${student.student_name.replace(/\s/g, '').toLowerCase()}`
                };
                
                allMeetings.push(meeting);
                remainingMeetings--;
                
                if (remainingMeetings === 0) break;
              }
            }
          }
        }
      }
    });
    
    return allMeetings;
  }
};

export default ApiService;
