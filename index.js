const id1 = document.getElementById('id1')
const id2 = document.getElementById('id2')
const id3 = document.getElementById('id3')
const id4 = document.getElementById('id4')
const page1 = document.getElementById('page1')
const page2 = document.getElementById('page2')
const page3 = document.getElementById('page3')
const page4 = document.getElementById('page4')

const mebleg = document.getElementById('mebleg') 
const muddet = document.getElementById('muddet') 
const faiz = document.getElementById('faiz') 
const depo = document.getElementById('depo') 
const qiymet = document.getElementById('qiymet') 
const ilkinfaiz = document.getElementById('ilkinfaiz') 
const krdmuddet = document.getElementById('krdmuddet') 
const ipoteka = document.getElementById('ipoteka')
const ipomuddet = document.getElementById('ipomuddet')

const meblegid = document.getElementById('meblegid')
const muddetid = document.getElementById('muddetid')
const faizid = document.getElementById('faizid')
const depoid = document.getElementById('depoid')
const qiymetid = document.getElementById('qiymetid')
const ilkinfaizid = document.getElementById('ilkinfaizid')
const krdmuddetid = document.getElementById('krdmuddetid')
const ipotekaid = document.getElementById('ipotekaid')
const ipomuddetid = document.getElementById('ipomuddetid')

const kreditodenis = document.getElementById('kreditodenis')
const depoodenis = document.getElementById('depoodenis')
const faizshow = document.getElementById('faizshow')
const ayliqfaiz = document.getElementById('ayliqfaiz')
const yearfaiz = document.getElementById('yearfaiz')
const krdmebleg = document.getElementById('krdmebleg')
const faizodenisi = document.getElementById('faizodenisi')
const avtoodenis = document.getElementById('avtoodenis')
const umumiodenis1 = document.getElementById('umumiodenis1')
const umumiodenis2 = document.getElementById('umumiodenis2')

let arr = [1, 2, 3, 4]
let arrid = [id1, id2, id3, id4]
let pageid = [page1, page2, page3, page4]

// ------ turn page

function turn(page) {
    for (let i = 0; i < arr.length; i++) {
        arrid[i].style.display = (arr[i] == page) ? 'flex' : 'none'
    }
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == page) {
            pageid[i].style.backgroundColor = '#0a0a0a'
            pageid[i].style.color = "#fff"
        }
        else {
            pageid[i].style.backgroundColor = '#fff'
            pageid[i].style.color = "#0a0a0a"
        }
    }
}
// ------End Turn page

let kreditarr = [mebleg, muddet, faiz, depo, qiymet, ilkinfaiz, krdmuddet, ipoteka, ipomuddet]
let idarr = [meblegid, muddetid, faizid, depoid, qiymetid, ilkinfaizid, krdmuddetid, ipotekaid, ipomuddetid]

add()
calculatekredir()
calculatekdepozit()
calculatekavto()
calculateipoteka()
calculatefaiz()

// ------page1
function meblegadd(elem) {
    mebleg.innerHTML = add(elem)
    kreditodenis.innerHTML = calculatekredir()
}
function muddetadd(elem) {
    muddet.innerHTML = add(elem)
    kreditodenis.innerHTML = calculatekredir()
}
function faizadd(elem) {
    faiz.innerHTML = add(elem)
    kreditodenis.innerHTML = calculatekredir()
}
// ------End page1

// ------page2
function depoadd(elem) {
    depo.innerHTML = add(elem)
    depoodenis.innerHTML = calculatekdepozit()
}
// ------End page2

// ------page3
function qiymetadd(elem) {
    qiymet.innerHTML = add(elem)
    avtoodenis.innerHTML = calculatekavto()
}
function ilkinfaizadd(elem) {
    ilkinfaiz.innerHTML = add(elem)
    umumiodenis1.innerHTML = calculateumimiodenis()
    umumiodenis2.innerHTML = calculateumimiodenis()
}
function krdmuddetadd(elem) {
    krdmuddet.innerHTML = add(elem)
    avtoodenis.innerHTML = calculatekavto()
}
// ------End page3

// ------page4
function ipotekaadd(elem) {
    ipoteka.innerHTML = add(elem)
    krdmebleg.innerHTML = calculatefaiz()

}
function ipomuddetadd(elem) {
    ipomuddet.innerHTML = add(elem)
    faizodenisi.innerHTML = calculateipoteka()
}
// ------End page4

function add(rng) {
    let kod = 0
    for (let i = 0; i < kreditarr.length; i++) {
        if(kreditarr[i] === rng){
            kod = idarr[i].value
        }
    }
    return kod
}

function calculatekredir() {
    let kod = 0
    kod = Math.floor((meblegid.value / muddetid.value) + (((meblegid.value / muddetid.value) * (faizid.value / 12)) / 100))
    return kod
}

function calculatekdepozit() {
    let kod = 0
    kod = Math.floor((depoid.value * 2) / 100)
    return kod
}

function calculatekavto() {
    let kod = 0
    kod = Math.floor(qiymetid.value / krdmuddetid.value)
    return kod
}
function calculateumimiodenis() {
    let kod = 0
    kod = Math.floor(qiymetid.value - ((qiymetid.value * ilkinfaizid.value) / 100))
    return kod
}

function calculateipoteka() {
    let kod = 0
    kod = Math.floor(ipotekaid.value / ipomuddetid.value)
    return kod
}
function calculatefaiz(){
    let kod = 0
    kod = ipotekaid.value
    return kod
}

let arr2 = [1,2,3,4,5,6]
function faizbtn(item) {
    for (let i = 0; i < arr2.length; i++) {
        if(arr2[i] == item){
            faizshow.innerHTML = 7 + arr2[i]
            depoodenis.innerHTML = Math.floor((depoid.value * 2) / 100) * arr2[i]
        }
    }
}

let arr3 = [1,2]
function year(item) {
    for (let i = 0; i < arr3.length; i++) {
        if(arr3[i] == item){
            ayliqfaiz.innerHTML = arr3[i] * arr3[i] * 2
        }
    }
}

let btnfaiz = [4,7,8,11,12,13]
function degree(item) {
    for (let i = 0; i < arr2.length; i++) {
        if(arr2[i] == item){
            yearfaiz.innerHTML = btnfaiz[i]
        }
    }
}