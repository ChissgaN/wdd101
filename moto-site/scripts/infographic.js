document.addEventListener('DOMContentLoaded', function() {
    initializeHotspots();
});

function initializeHotspots() {
    
    const hotspots = document.querySelectorAll('.hotspot');
    
    if (hotspots.length === 0) {
        return;
    }

    hotspots.forEach((hotspot, index) => {
        
        hotspot.addEventListener('mouseenter', function(e) {
            showTooltip(e.target);
        });
        
        hotspot.addEventListener('mouseleave', function(e) {
            hideTooltip(e.target);
        });
        
        hotspot.addEventListener('click', function(e) {
            e.preventDefault();
            toggleTooltipMobile(e.target);
        });
        
        hotspot.addEventListener('touchstart', function(e) {
            e.preventDefault();
            toggleTooltipMobile(e.target);
        });
    });
}

function showTooltip(hotspot) {

    removeAllTooltips();
    
    const info = hotspot.dataset.info;
    if (!info) {
        return;
    }
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = info;
    
    document.body.appendChild(tooltip);
    
    positionTooltip(tooltip, hotspot);
    
    setTimeout(() => {
        tooltip.classList.add('show');
    }, 10);
    
    hotspot._tooltip = tooltip;
}

function hideTooltip(hotspot) {
    
    const tooltip = hotspot._tooltip;
    if (tooltip) {
        tooltip.classList.remove('show');
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.remove();
            }
            hotspot._tooltip = null;
        }, 300);
    }
}

function toggleTooltipMobile(hotspot) {
    
    if (hotspot._tooltip) {
        hideTooltip(hotspot);
    } else {
        removeAllTooltips();
        showTooltip(hotspot);
    }
}

function positionTooltip(tooltip, hotspot) {
    const rect = hotspot.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    
    let left = rect.left + scrollLeft + (rect.width / 2);
    let top = rect.top + scrollTop - 10;
    
    tooltip.style.position = 'absolute';
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    tooltip.style.transform = 'translateX(-50%)';
    tooltip.style.zIndex = '1000';
    
    setTimeout(() => {
        const tooltipRect = tooltip.getBoundingClientRect();
        
        if (tooltipRect.left < 10) {
            tooltip.style.left = (10 + scrollLeft) + 'px';
            tooltip.style.transform = 'translateX(0)';
        } else if (tooltipRect.right > window.innerWidth - 10) {
            tooltip.style.left = (window.innerWidth - tooltipRect.width - 10 + scrollLeft) + 'px';
            tooltip.style.transform = 'translateX(0)';
        }
        
        if (tooltipRect.top < 10) {
            tooltip.style.top = (rect.bottom + scrollTop + 10) + 'px';
        }
    }, 10);
}

function removeAllTooltips() {
    const existingTooltips = document.querySelectorAll('.tooltip');
    existingTooltips.forEach(tooltip => {
        tooltip.remove();
    });
    
    const hotspots = document.querySelectorAll('.hotspot');
    hotspots.forEach(hotspot => {
        hotspot._tooltip = null;
    });
}

window.addEventListener('beforeunload', function() {
    removeAllTooltips();
});

window.addEventListener('resize', function() {
    removeAllTooltips();
});