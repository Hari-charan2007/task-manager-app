let currentDate = new Date();

async function loadCalendar(){

    const response =
    await fetch("/tasks");

    const tasks =
    await response.json();

    const year =
    currentDate.getFullYear();

    const month =
    currentDate.getMonth();

    const monthNames = [

        "January","February","March",
        "April","May","June",
        "July","August","September",
        "October","November","December"

    ];

    document.getElementById(
        "monthYear"
    ).innerText =
    `${monthNames[month]} ${year}`;

    const daysInMonth =
    new Date(year,month+1,0).getDate();

    let output = "";

    for(let day=1; day<=daysInMonth; day++){

        let taskHTML = "";

        tasks.forEach(task=>{

            if(task.due_date){

                const due =
                new Date(task.due_date);

                if(
                    due.getDate() === day &&
                    due.getMonth() === month &&
                    due.getFullYear() === year
                ){

                    taskHTML += `
                    <div class="task-item">
                        ${task.title}
                    </div>
                    `;
                }
            }

        });

        output += `
        <div class="day">

            <strong>${day}</strong>

            ${taskHTML}

        </div>
        `;
    }

    document.getElementById(
        "calendarGrid"
    ).innerHTML = output;
}

function prevMonth(){

    currentDate.setMonth(
        currentDate.getMonth()-1
    );

    loadCalendar();
}

function nextMonth(){

    currentDate.setMonth(
        currentDate.getMonth()+1
    );

    loadCalendar();
}

loadCalendar();