(function () {
  document.getElementById("country-count").textContent = Object.keys(COUNTRIES).length;
  document.getElementById("university-count").textContent = CITIES.length;

  var element = document.getElementById("visited-map");
  var map = new Datamap({
    scope: "world",
    element: element,
    projection: "mercator",
    responsive: true,
    width: 1000,
    height: 600,
    aspectRatio: 0.6,
    fills: {
      defaultFill: "var(--global-divider-color)",
      visited: "var(--global-theme-color)",
    },
    geographyConfig: {
      borderColor: "var(--global-bg-color)",
      highlightOnHover: false,
      popupOnHover: false,
    },
    data: COUNTRIES,
  });

  // A viewBox scales the map and markers together without overwriting the zoom transform on resize.
  var svg = d3
    .select(element)
    .select("svg")
    .attr("viewBox", "0 0 1000 600")
    .attr("role", "img")
    .attr("aria-label", "Countries and universities visited");
  var viewport = svg.append("g");
  viewport.node().appendChild(svg.select(".datamaps-subunits").node());
  var gCities = viewport.append("g");
  var tooltip = d3.select(element).append("div").attr("class", "hoverinfo visited-places-tooltip");

  function positionTooltip() {
    var position = d3.mouse(element);
    var left = Math.max(8, Math.min(position[0] + 10, element.clientWidth - tooltip.node().offsetWidth - 8));
    var top = Math.max(8, Math.min(position[1] + 10, element.clientHeight - tooltip.node().offsetHeight - 8));
    tooltip.style("left", left + "px").style("top", top + "px");
  }

  function addTooltips(selection, getName) {
    selection
      .on("mouseover", function (data) {
        tooltip.text(getName(data)).style("display", "block");
        positionTooltip();
      })
      .on("mousemove", positionTooltip)
      .on("mouseout", function () {
        tooltip.style("display", "none");
      });
  }

  addTooltips(svg.selectAll(".datamaps-subunit"), function (geography) {
    return geography.properties.name;
  });

  var cities = gCities
    .selectAll(".city")
    .data(CITIES)
    .enter()
    .append("circle")
    .attr("class", "city")
    .attr("r", function (city) {
      return city.radius;
    })
    .attr("cx", function (city) {
      return map.latLngToXY(city.latitude, city.longitude)[0];
    })
    .attr("cy", function (city) {
      return map.latLngToXY(city.latitude, city.longitude)[1];
    });

  addTooltips(cities, function (city) {
    return city.name;
  });

  var zoom = d3.behavior
    .zoom()
    .scaleExtent([1, 10])
    .on("zoom", function () {
      viewport.attr("transform", "translate(" + d3.event.translate + ")scale(" + d3.event.scale + ")");
      cities.attr("r", function (city) {
        return city.radius / d3.event.scale;
      });
    });

  svg.call(zoom);
  document.getElementById("reset-map").addEventListener("click", function () {
    zoom.scale(1).translate([0, 0]);
    svg.call(zoom.event);
  });
})();
