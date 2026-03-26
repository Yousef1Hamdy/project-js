'use strict';

// prettier-ignore



// let map, mapEvent;
class Workout {
    date = new Date();
    id = (Date.now() + '').slice(-10);
    clicks = 0;

    constructor(coords, distance, duration) {
        this.coords = coords; //[lat,lng]
        this.distance = distance; // in / km
        this.duration = duration; // in min
    }

    _setDescription() {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${months[this.date.getMonth()]} ${this.date.getDate()}`
    }

    click() {
        this.clicks++;
    }

}

class Running extends Workout {
    type = 'running';
    constructor(coords, distance, duration, cadence) {
        super(coords, distance, duration);
        this.cadence = cadence;
        this._setDescription();
        this.calcPace();
    }

    calcPace() {
        // min / km
        this.pace = this.duration / this.cadence;
    }
}

class Cycling extends Workout {
    type = 'cycling';
    constructor(coords, distance, duration, elevationGain) {
        super(coords, distance, duration);
        this.elevationGain = elevationGain;
        this._setDescription();
        this.calcSpeed();
    }

    calcSpeed() {
        // km / h
        this.speed = this.distance / (this.duration / 60);
    }
}
// ///////////////////////////////////////////////////
const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');

// /////////////////////////////////////////////////////////
class App {
    #map;
    #mapZom = 13;
    #mapEvent;
    #workouts = [];

    constructor() {
        this._getPosition()
        // map

        // Get data from local storage
        this._getLocalStorage();
        // Attach event handlers
        form.addEventListener('submit', this._newWorkout.bind(this))
        inputType.addEventListener('change', this._toggleElevationField)
        containerWorkouts.addEventListener('click', this._moveToPopup.bind(this))
        containerWorkouts.addEventListener('click', this._deleteWorkout.bind(this))
        // this._deleteWorkout();
    }

    _getPosition() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(this._lodeMap.bind(this),
                function () {
                    alert('Could not retrieve your location');
                })
            console.log(this)
        }
    }

    _lodeMap(position) {
        console.log(this, position)
        const { latitude } = position.coords;
        const { longitude } = position.coords;
        // console.log(`https://www.google.com/maps/@${latitude},${longitude}`);

        const coords = [latitude, longitude];
        // code جاهز من مكتبه leaflet 
        // l  عباره عن  name space
        //  13  للتحكم التكبير و التصغير للخريطه
        this.#map = L.map('map').setView(coords, this.#mapZom);

        // الخريطه ببتقسم ل مربعات له اشكال زي  org  , fr/hoot/
        L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(this.#map);

        // add marker

        // console.log(map)
        this.#map.on('click', this._showForm.bind(this))

        this.#workouts.forEach(workout => this._renderWorkoutMarker(workout))

    }

    _showForm(mapE) {
        console.log(this)
        this.#mapEvent = mapE;
        form.classList.remove('hidden');
        inputDistance.focus();
    }

    _hideForm() {
        form.style.display = 'none';
        form.classList.add('hidden');
        setTimeout(() => form.style.display = ' grid', 1000)
    }

    _toggleElevationField() {
        inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
        inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
    }
    _newWorkout(e) {
        console.log(this, e)
        e.preventDefault();
        const validInputs = (...inputs) =>
            inputs.every(inp => Number.isFinite(inp));
        const allPositive = (...inputs) => inputs.every(inp => inp > 0);

        // Get data from form
        const type = inputType.value;
        const distance = +inputDistance.value;
        const duration = +inputDuration.value;
        const { lat, lng } = this.#mapEvent.latlng;
        let workout;

        // If workout running, create running object
        if (type == 'running') {
            const cadence = +inputCadence.value;
            // Check if data is valid
            console.log(distance, duration, cadence)
            if (
                !validInputs(distance, duration, cadence) ||
                !allPositive(distance, duration, cadence)
            )
                return alert('Inputs have to be positive numbers!-')

            // Create new workout object
            workout = new Running([lat, lng], distance, duration, cadence)
        }


        // If workout cycling, create cycling object
        if (type == 'cycling') {
            const elevation = +inputElevation.value;
            // Check if data is valid
            console.log(distance, duration, elevation)
            if (
                !validInputs(distance, duration, elevation) ||
                !allPositive(distance, duration)
            )
                return alert('Inputs have to be positive numbers!')

            // Create new workout object
            workout = new Cycling([lat, lng], distance, duration, elevation)
        }


        // Add new object to workout array
        this.#workouts.push(workout);

        // Render workout on map as marker
        this._renderWorkoutMarker(workout)

        inputCadence.value = inputDistance.value = inputDuration.value = '';

        console.log(this.#workouts)

        // Render workout on list
        this._renderWorkout(workout)

        // hidden form
        this._hideForm();
        // localstorage
        this._setLocalStorage();


    }


    // 
    _renderWorkoutMarker(workout) {

        L.marker(workout.coords).addTo(this.#map)
            .bindPopup(L.popup({
                maxWidth: 250,
                minWidth: 100,
                autoClose: false,
                closeOnClick: false,
                className: `${workout.type}-popup`
            }))
            .setPopupContent(`${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'} ${workout.description}`)
            .openPopup();
    }

    _renderWorkout(workout) {
        let html = `
        <li class="workout workout--${workout.type}" data-id="${workout.id}">
            <h2 class="workout__title">${workout.description}</h2>
            <div class="workout__details">
                <span class="workout__icon">${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}</span>
                <span class="workout__value">${workout.distance}</span>
                <span class="workout__unit">km</span>
            </div>
            <div class="workout__details">
                <span class="workout__icon">⏱</span>
                <span class="workout__value">${workout.duration}</span></span>
                <span class="workout__unit">min</span>
            </div>
        `;

        if (workout.type === 'running') {
            html += `
                <div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${workout.pace.toFixed(1)}</span>
                    <span class="workout__unit">min/km</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">🦶🏼</span>
                    <span class="workout__value">${workout.cadence}</span>
                    <span class="workout__unit">spm</span>
                </div>
            </li>
            `
        }

        if (workout.type === 'cycling') {
            html += `
                <div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${workout.speed.toFixed(1)}</span>
                    <span class="workout__unit">km/h</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">⛰</span>
                    <span class="workout__value">${workout.elevation}</span>
                    <span class="workout__unit">m</span>
                </div>
        </li>
            `
        }

        form.insertAdjacentHTML('afterend', html);

    }

    _moveToPopup(e) {
        if (!this.#map) return
        const workoutEl = e.target.closest('.workout');
        if (!workoutEl) return;

        const workout = this.#workouts.find(work => work.id == workoutEl.dataset.id);

        this.#map.setView(workout.coords, this.#mapZom, {
            animate: true,
            pan: {
                duration: 1,
            }
        })
        // using the public interface
        // workout.click();

    }

    _setLocalStorage() {
        localStorage.setItem('workouts', JSON.stringify(this.#workouts));
    }
    data = JSON.parse(localStorage.getItem('workouts'));
    _getLocalStorage() {
        console.log(this.data)

        if (!this.data) return;

        this.#workouts = this.data;
        this.#workouts.forEach(work => {
            this._renderWorkout(work);
        });
        console.log(this.#workouts)

    }


    _deleteWorkout(e) {
        const workoutEl = e.target.closest('.workout');
        if (!workoutEl) return;

        const workoutId = workoutEl.dataset.id;
        const index = this.#workouts.findIndex(workout => workout.id === workoutId);

        if (index !== -1) {
            this.#workouts.splice(index, 1); // Remove from array
            this._setLocalStorage(); // Update local storage
            workoutEl.remove(); // Remove from UI
            // this.#workouts.forEach(work => this._renderWorkoutMarker(work))
            location.reload();
        }
        console.log(this.data)
    }

}


const app = new App();
// app._deleteWorkout();
