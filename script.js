let chords = []
let startTime = 0
let index = 0

// carregar acordes
fetch("chords.json")
.then(r => r.json())
.then(data => {

chords = data
console.log("Acordes carregados:", chords)

})
.catch(err => console.error("Erro carregando chords.json", err))


async function startGame(){

document.getElementById("status").innerText = "Carregando MIDI..."

await Tone.start()

const synth = new Tone.PolySynth().toDestination()

const response = await fetch("doralice.mid")
const arrayBuffer = await response.arrayBuffer()

const midi = new Midi(arrayBuffer)

document.getElementById("status").innerText = "Tocando..."

midi.tracks.forEach(track => {

track.notes.forEach(note => {

synth.triggerAttackRelease(
note.name,
note.duration,
note.time
)

})

})

Tone.Transport.start()

startTime = Date.now()

setInterval(updateChord,100)

}


function updateChord(){

if(chords.length === 0) return

let t = (Date.now() - startTime)/1000

if(index < chords.length - 1){

if(t > chords[index+1].time){
index++
}

}

let current = chords[index]

document.getElementById("chord").innerText = current.chord
document.getElementById("lyric").innerText = current.lyric

if(index < chords.length-1){

document.getElementById("next").innerText =
"Próximo acorde: " + chords[index+1].chord

}

}


function changeSpeed(value){

Tone.Transport.playbackRate = value

document.getElementById("speedLabel").innerText =
value + "x"

}