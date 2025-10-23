const sheeps = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1]
const stado = sheeps.length
const white = sheeps.filter(sheep => sheep === 1).length
console.log('количество белых овец ' + white + ' штук')

console.log ('количество черных овец ' + (stado - white) + ' golov ')

