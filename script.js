let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: 'deg'
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: 'px'
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: '%'
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    }
}

const filtersConatainer = document.querySelector('.filters')
const imageCanvas = document.querySelector('#image-canvas')
const imageInput = document.querySelector('#image-input')
const canvasCtx = imageCanvas.getContext('2d')
const resetButton = document.querySelector('#reset-btn')
const downloadButton = document.querySelector('#download-btn')
const presetsContainer = document.querySelector('.presets')

let file = null;
let image = null

function createFilterElement(name, unit = '%', value, min, max){
    const div = document.createElement('div');
    div.classList.add('filter');
    const input = document.createElement('input');
    input.type = 'range';
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;
    
    const p = document.createElement('p');
    p.innerText = name

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener('input', (event) =>{
        filters[name].value = input.value
        applyFilter()
    })

    return div;
} 


function createFilters(){
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

        filtersConatainer.appendChild(filterElement)
        
    })
}

createFilters()



imageInput.addEventListener('change', (e) =>{
    file = event.target.files[0]
    const imagePlaceholder = document.querySelector('.placeholder')
    imageCanvas.style.display = "block"
    imagePlaceholder.style.display = "none"

    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () =>{
        image = img
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img,0,0)
    }
})

function applyFilter(){

    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)
     canvasCtx.filter = `
        brightness(${filters.brightness.value }${filters.brightness.unit})
        contrast(${filters.contrast.value}${filters.contrast.unit})
        saturate(${filters.saturation.value}${filters.saturation.unit})
        hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
        blur(${filters.blur.value}${filters.blur.unit})
        sepia(${filters.sepia.value}${filters.sepia.unit})
        grayscale(${filters.grayscale.value}${filters.grayscale.unit})
        opacity(${filters.opacity.value}${filters.opacity.unit})
        invert(${filters.invert.value}${filters.invert.unit})
    `.trim()
    canvasCtx.drawImage(image,0,0)
}

resetButton.addEventListener('click', () =>{
    filters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: '%'
        },
        contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: '%'
        },
        exposure: {
            value: 100,
            min: 0,
            max: 200,
            unit: '%'
        },
        saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: '%'
        },
        hueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: 'deg'
        },
        blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: 'px'
        },
        sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: '%'
        },
        grayscale: {
            value: 0,
            min: 0,
            max: 100,
            unit: '%'
        },
        opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: '%'
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: '%'
        },
        sharpen: {
            value: 0,
            min: 0,
            max: 100,
            unit: '%'
        }
    }

    applyFilter()

    filtersConatainer.innerHTML = ""
    createFilters()
})

downloadButton.addEventListener('click', ()=>{
    const link = document.createElement('a')
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})

const presets = {
    original: {
        brightness: 100,
        contrast: 100,
        exposure: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        sepia: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 110,
        contrast: 90,
        exposure: 105,
        saturation: 80,
        hueRotation: 10,
        blur: 0,
        sepia: 40,
        grayscale: 10,
        opacity: 100,
        invert: 0
    },

    dramatic: {
        brightness: 90,
        contrast: 150,
        exposure: 95,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        sepia: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    cool: {
        brightness: 100,
        contrast: 110,
        exposure: 105,
        saturation: 120,
        hueRotation: 200,
        blur: 0,
        sepia: 0,
        grayscale: 0,
        opacity: 100,
        invert: 0
    },

    bw: {
        brightness: 110,
        contrast: 130,
        exposure: 100,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        sepia: 0,
        grayscale: 100,
        opacity: 100,
        invert: 0
    },
    sunset: {
    brightness: 115,
    contrast: 110,
    exposure: 110,
    saturation: 140,
    hueRotation: 20,
    blur: 0,
    sepia: 20,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

cinematic: {
    brightness: 95,
    contrast: 140,
    exposure: 90,
    saturation: 85,
    hueRotation: 180,
    blur: 0,
    sepia: 5,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

warm: {
    brightness: 110,
    contrast: 105,
    exposure: 110,
    saturation: 120,
    hueRotation: 15,
    blur: 0,
    sepia: 25,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

cold: {
    brightness: 100,
    contrast: 115,
    exposure: 105,
    saturation: 110,
    hueRotation: 210,
    blur: 0,
    sepia: 0,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

dreamy: {
    brightness: 120,
    contrast: 80,
    exposure: 115,
    saturation: 130,
    hueRotation: 0,
    blur: 3,
    sepia: 10,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

moody: {
    brightness: 85,
    contrast: 150,
    exposure: 85,
    saturation: 70,
    hueRotation: 260,
    blur: 0,
    sepia: 0,
    grayscale: 20,
    opacity: 100,
    invert: 0
},

retro: {
    brightness: 105,
    contrast: 90,
    exposure: 100,
    saturation: 75,
    hueRotation: 30,
    blur: 0,
    sepia: 50,
    grayscale: 10,
    opacity: 100,
    invert: 0
},

neon: {
    brightness: 110,
    contrast: 160,
    exposure: 105,
    saturation: 180,
    hueRotation: 300,
    blur: 0,
    sepia: 0,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

soft: {
    brightness: 115,
    contrast: 85,
    exposure: 110,
    saturation: 105,
    hueRotation: 0,
    blur: 2,
    sepia: 5,
    grayscale: 0,
    opacity: 100,
    invert: 0
},

highkey: {
    brightness: 135,
    contrast: 75,
    exposure: 130,
    saturation: 110,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    grayscale: 0,
    opacity: 100,
    invert: 0
}

};

Object.keys(presets).forEach(presetName =>{
    const presetButton = document.createElement('button')
    presetButton.classList.add('btn')
    presetButton.innerText = presetName
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener('click', () => {
    const preset = presets[presetName];

    Object.keys(preset).forEach(filterName => {
        if (filters[filterName]) {
            filters[filterName].value = preset[filterName];
        }
    });

    filtersConatainer.innerHTML = "";
    createFilters();
    applyFilter();
});

})
