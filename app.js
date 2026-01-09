// ===== DOM ELEMENTS =====

const flexDirectionDemo = document.getElementById('displayOne');
const flexWrapDemo = document.getElementById('displayTwo');

const directionCodeOne = document.getElementById('directionCodeOne');
const directionCodeTwo = document.getElementById('directionCodeTwo');
const justifyCodeOne = document.getElementById('justifyCodeOne');
const wrapCodeTwo = document.getElementById('wrapCodeTwo');

// ===== HELPERS =====

function switchExclusiveClass(element, allowedClasses, activeClass) {
    allowedClasses.forEach(cls => {
        if (cls === activeClass) {
            element.classList.add(cls);
        } else {
            element.classList.remove(cls);
        }
    });
}

function bindToggleGroup({ buttons, display, classes, codeEl }) {
    buttons.forEach(({ id, className }) => {
        const button = document.getElementById(id);

        button.addEventListener('click', () => {
            switchExclusiveClass(display, classes, className);

            if (codeEl) {
                codeEl.innerText = className; // directly use className
            }
        });
    });
}

// ===== FLEX DIRECTION (DISPLAY ONE) =====

const flexDirectionClasses = [
    'flex-row',
    'flex-column',
    'flex-row-reverse',
    'flex-column-reverse'
];

bindToggleGroup({
    display: flexDirectionDemo,
    classes: flexDirectionClasses,
    codeEl: directionCodeOne,
    buttons: [
        { id: 'btn-direction-row', className: 'flex-row'},
        { id: 'btn-direction-column', className: 'flex-column'},
        { id: 'btn-direction-row-reverse', className: 'flex-row-reverse'},
        { id: 'btn-direction-column-reverse', className: 'flex-column-reverse'}
    ]
});

// ===== JUSTIFY CONTENT (DISPLAY ONE) =====

const justifyContentClasses = [
    'justify-start',
    'justify-center',
    'justify-end',
    'justify-space-between',
    'justify-space-around'
];

bindToggleGroup({
    display: flexDirectionDemo,
    classes: justifyContentClasses,
    codeEl: justifyCodeOne,
    buttons: [
        { id: 'btn-justify-start', className: 'justify-start'},
        { id: 'btn-justify-center', className: 'justify-center'},
        { id: 'btn-justify-end', className: 'justify-end'},
        { id: 'btn-justify-space-between', className: 'justify-space-between'},
        { id: 'btn-justify-space-around', className: 'justify-space-around'}
    ]
});

// ===== FLEX DIRECTION (DISPLAY TWO) =====

bindToggleGroup({
    display: flexWrapDemo,
    classes: ['flex-row', 'flex-column'],
    codeEl: directionCodeTwo,
    buttons: [
        { id: 'btn-wrap-direction-row', className: 'flex-row' },
        { id: 'btn-wrap-direction-column', className: 'flex-column' }
    ]
});

// ===== FLEX WRAP (DISPLAY TWO) =====

const flexWrapClasses = [
    'flex-nowrap',
    'flex-wrap',
    'flex-wrap-reverse'
];

bindToggleGroup({
    display: flexWrapDemo,
    classes: flexWrapClasses,
    codeEl: wrapCodeTwo,
    buttons: [
        { id: 'btn-wrap-nowrap', className: 'flex-nowrap' },
        { id: 'btn-wrap-wrap', className: 'flex-wrap' },
        { id: 'btn-wrap-wrap-reverse', className: 'flex-wrap-reverse' }
    ]
});