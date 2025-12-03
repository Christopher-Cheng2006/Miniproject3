class Assignment{
    
    constructor(assignmentName){
        this.assignmentName = assignmentName 
        this.status = "released"
        this._grade = null 
    }

    setGrade(grade){
        this._grade = grade

        if(grade < 50){
            this.status = "fail"
        }else{
            this.status = "pass"
        }
    }

    getGradeValue(){
        return this._grade
    }
}

class Student{
    constructor(fullName,email, observer){
        this.fullName = fullName
        this.email = email
        this.assignmentStatuses = []
        this.observer = observer
    }

    setFullName(name){
        this.fullName = name
    }
    setEmail(email){
        this.email = email 
    }

    findAssignment(assignmentName){
    return this.assignmentStatuses.find(a => a.assignmentName === assignmentName) 
    } //a helper method for updateAssignmentStatus

    updateAssignmentStatus(assignmentName, grade){
    let Binah = this.findAssignment(assignmentName) //a varaible named Binah which finds the assignment name using the helper method

    if(!Binah){
        Binah = new Assignment(assignmentName) //creates a new assignment 
        this.assignmentStatuses.push(Binah)
        this.observer.notify(this.fullName, assignmentName, "released")
    } //if the assignment name is not find puts it in the assignmentStatuses arry and calls Observer 

    if(typeof grade == "number"){
        Binah.setGrade(grade)
        this.observer.notify(this.fullName, assignmentName, Binah.status)
    } //if there actually is a grade updates it with either a passed or a failed depending on if its above/below 50, then calls observer 
    }

    assignmentStatus(assignmentName){
        const Gebura = this.findAssignment(assignmentname)
        if(!Gebura){return "hasn't been assigned yet"}
        if(Gebura.status === "passed"){return "pass"}
        if(Gebura.status === "failed"){return "fail"}
        return Gebura.status
    } //updates the status to pass, fail or not assigned if the assignment doesnt exist 

    async startWorking(assignmentName){
        let assignment = this.findAssignment(assignmentName) //finds and creates the assignment
        if(!assignment){
            assignment = new Assignment(assignmentName)
            this.assignmentStatuses.push(assignment)
            this.observer.notify(this.fullName,assignmentName, assignment.status)
        }
      
       if(assignment.status !== "submitted"){
        assignment.status = "working"
        this.observer.notify(this.fullName, assignmentName, "working")  
        setTimeout(()=>{this.submitAssignment(assignmentName)},500)
       } //updates the status to working if it isnt submitted
    }

    async submitAssignment(assignmentName){
        const NothingThere = this.findAssignment(assignmentName)

        if(!NothingThere || NothingThere.status === "submitted"){return}//returns if the assignment is not found or the status is already submitted 
        NothingThere.status = "submitted"
        this.observer.notify(this.fullName, assignmentName, "submitted")
        setTimeout(()=>{
            const Angela = Math.floor(Math.random()*101) //sets the grade anywehre between 0 to 100
            NothingThere.setGrade(Angela) //puts angela into grade 
            this.observer.notify(this.fullName, assignmentName, NothingThere.status)
        },500) //does all of this after 500 ms 
    }

    getGrade(){
        const grades = this.assignmentStatuses
        .map(a=> a.getGradeValue()) //creates a new array by transform the elements of the orginoal array 
        .filter(g => g !== null) //removes any assignments that hasnt been graded 
        
        if(grades.length === 0){return 0}else{
            return grades.reduce((a,b) => a+b,0) / grades.length
        } //returns the average of all the grades 
    }   
}
class ClassList{
    constructor(){
            this.Students = []
        }
        addStudent(Student){
            this.Students.push(Student) //pushes Student into the Students array
            console.log(`${Student.fullName} has been added to the Classlist.`) //notfies that the student has been added because thats what the output shows 
        }
        removeStudent(Student){
            this.Students = this.Students.filter(s => s != Student) //removes Student from the said array
        }
        findStudentByName(name){
            return this.Students = this.Students.find(s => s.fullName == name) //finds the student by name 
        }
        findOutStandingAssignment(assignmentName){
        const outstand = []
        this.Students.forEach(student =>{
            const assignment = student.findAssignment(assignmentName) //finds the assignment name 

            if(!assignment || assignment.status === "released" || assignment.status=== "working"){
                outstand.push(student.fullName)
            }// pushes the students name if the assignment doesnt exist, the status is still released or if its status is working 
        })
        return outstand
        }

        async releaseAssignmentsParallel(assignmentName){
    const promises = []

    this.Students.forEach(student =>{
        assignmentName.forEach(name =>{ //loops thru all the students and assignments 
            const p = new Promise(resolve =>{ //creates a promise for each sudent assignment 
                setTimeout(()=>{student.updateAssignmentStatus(name) 
                    resolve()},0) //sets promise as fulfilled 
            })
            promises.push(p)
        })
    })
    await Promise.all(promises) //waits all the relases to finsish 
}
sendReminder(assignmentName){
    this.Students.forEach(student =>{
        const assignment = student.findAssignment(assignmentName)

        if(!assignment){
            const Dante = new Assignment(assignmentName)
            Dante.status = "final reminder"
            student.assignmentStatuses.push(Dante)
            student.observer.notify(student.fullName, assignmentName, "final reminder")
            student.submitAssignment(assignmentName)
        }else if(assignment.status !== "submitted"){
            assignment.status = "final reminder"
            student.observer.notify(student.fullName, assignmentName, "final reminder")
            student.submitAssignment(assignmentName)
        }
        })
           
}
}


class Observer{
        notify(StudentName,assignmentName, status){
        let message

        if(status === "released"){message = `${StudentName}, ${assignmentName} has been released.`}
        else if(status === "working"){message = `${StudentName} is working on ${assignmentName}.`}
        else if(status === "submitted"){message = `${StudentName} has submitted ${assignmentName}.`}
        else if(status === "final reminder"){message = `${StudentName}, final reminder for ${assignmentName}.`}
        else if(status === "passed" || status === "failed"){message = `${StudentName} has ${status} ${assignmentName}.`}
        else{message = `${StudentName}, has ${status} ${assignmentName}`} //a fallback 

         console.log(`Observer -> ${message}`)
    } //the notify method that ive been using this whole time 


}


const observer = new Observer()
const classList = new ClassList(observer)

const s1 = new Student("Christopher Cheng", "cche242@gmail.com", observer)
const s2 = new Student("The Red Mist", "TRM242@example.com", observer)

classList.addStudent(s1)
classList.addStudent(s2)

classList.releaseAssignmentsParallel(["A1", "A2"]).then(() => {
  s1.startWorking("A1")
  s2.startWorking("A2")

  setTimeout(() => classList.sendReminder("A1"), 200)
});

    
