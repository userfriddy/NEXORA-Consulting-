(() => {
  'use strict';

  const serviceDetails = {
    strategy: {
      title: 'Business Strategy',
      intro: 'A clear strategy gives your team a useful way to make choices—not just a document to file away.',
      sections: [
        ['Where we begin', 'We clarify your ambitions, current position, and the market forces that matter most.'],
        ['What we work on', 'Strategic priorities, leadership alignment, business model questions, and a practical roadmap.'],
        ['What you take away', 'A shared direction, explicit choices, and next steps your team can own.']
      ]
    },
    growth: {
      title: 'Business Growth Consulting',
      intro: 'Find the right opportunities for your business and turn them into focused, actionable plans.',
      sections: [
        ['Where we begin', 'We look at customer needs, market options, and the capabilities you can build on.'],
        ['What we work on', 'Growth opportunities, market entry, customer expansion, and the practical path to test them.'],
        ['What you take away', 'A prioritized set of opportunities with clear assumptions and a sensible next move.']
      ]
    },
    marketing: {
      title: 'Marketing Strategy',
      intro: 'Bring customer insight and business ambition together in a marketing plan with a clear point of view.',
      sections: [
        ['Where we begin', 'We listen to your customers and understand the way your business currently goes to market.'],
        ['What we work on', 'Audience focus, channel priorities, customer journey, and measurement that supports better decisions.'],
        ['What you take away', 'A coherent marketing direction that connects positioning to day-to-day execution.']
      ]
    },
    operations: {
      title: 'Operations Consulting',
      intro: 'Simpler operations help people spend less energy navigating work and more energy moving it forward.',
      sections: [
        ['Where we begin', 'We map how work actually happens and listen to the people closest to it.'],
        ['What we work on', 'Process friction, roles and handoffs, operating rhythms, and opportunities to scale.'],
        ['What you take away', 'A practical improvement plan shaped with the team who will put it into practice.']
      ]
    },
    brand: {
      title: 'Brand Positioning',
      intro: 'A clear position makes it easier for the right customers to understand why you are different.',
      sections: [
        ['Where we begin', 'We explore your customer, competitive context, and the strengths your organization can credibly own.'],
        ['What we work on', 'Audience relevance, distinctiveness, value proposition, and the story that connects them.'],
        ['What you take away', 'A focused positioning foundation your people can explain and bring to life.']
      ]
    },
    development: {
      title: 'Business Development',
      intro: 'Create a more intentional path from promising introductions to lasting business relationships.',
      sections: [
        ['Where we begin', 'We examine your business development goals, current pipeline, and relationship landscape.'],
        ['What we work on', 'Partner opportunities, pipeline focus, outreach priorities, and a repeatable conversation approach.'],
        ['What you take away', 'A relationship-led plan with clear ownership, useful signals, and room to adapt.']
      ]
    }
  };

  const caseStudies = {
    horizon: {
      kicker: 'DEMO CASE 01 · B2B SERVICES · CONCEPT PROJECT',
      title: 'Finding the next horizon',
      disclaimer: 'Fictional concept case. This scenario, strategy, solution, and outcome are invented for a portfolio demonstration and do not describe a real client engagement.',
      sections: [
        ['Challenge', 'A fictional professional services firm had several possible growth paths but no shared way to decide where to focus.'],
        ['Strategy', 'Compare opportunities against customer relevance, strategic fit, and the capabilities the team could realistically develop.'],
        ['Solution', 'The concept engagement aligns the leadership team around a small number of testable priorities and a staged action plan.'],
        ['Illustrative outcome', 'A clearer growth thesis, explicit assumptions to validate, and a more focused set of next-step conversations. No results are claimed.']
      ]
    },
    signal: {
      kicker: 'DEMO CASE 02 · CONSUMER BRAND · CONCEPT PROJECT',
      title: 'A clearer place in the market',
      disclaimer: 'Fictional concept case. This scenario, strategy, solution, and outcome are invented for a portfolio demonstration and do not describe a real client engagement.',
      sections: [
        ['Challenge', 'A fictional emerging consumer brand wanted to be better understood by its intended audience in a crowded category.'],
        ['Strategy', 'Listen for customer needs, identify meaningful category tensions, and focus the brand story on credible points of difference.'],
        ['Solution', 'The concept work develops a positioning framework and aligns an initial go-to-market plan around the most relevant message.'],
        ['Illustrative outcome', 'A more coherent messaging foundation and practical questions to test with customers. This is not a real campaign or verified result.']
      ]
    },
    scale: {
      kicker: 'DEMO CASE 03 · MULTI-SITE BUSINESS · CONCEPT PROJECT',
      title: 'Making room to scale',
      disclaimer: 'Fictional concept case. This scenario, strategy, solution, and outcome are invented for a portfolio demonstration and do not describe a real client engagement.',
      sections: [
        ['Challenge', 'A fictional multi-site operator saw its teams solving similar operating problems in different ways as the business expanded.'],
        ['Strategy', 'Understand which practices need consistency and where local teams need room to adapt.'],
        ['Solution', 'The concept engagement maps critical handoffs, clarifies decision ownership, and outlines a small set of repeatable operating routines.'],
        ['Illustrative outcome', 'A proposed operating model and pilot plan to learn what works before a broader rollout. No operational gains are claimed.']
      ]
    }
  };

  const detailDialog = document.querySelector('#detail-dialog');
  const detailTitle = document.querySelector('#detail-title');
  const detailKicker = document.querySelector('#detail-kicker');
  const dialogBody = document.querySelector('.dialog-body');

  function showDetails(title, kicker, intro, sections) {
    detailTitle.textContent = title;
    detailKicker.textContent = kicker;
    dialogBody.replaceChildren();

    if (intro) {
      const paragraph = document.createElement('p');
      paragraph.textContent = intro;
      dialogBody.append(paragraph);
    }

    sections.forEach(([heading, copy]) => {
      const headingElement = document.createElement('h3');
      headingElement.textContent = heading;
      const paragraph = document.createElement('p');
      paragraph.textContent = copy;
      dialogBody.append(headingElement, paragraph);
    });

    detailDialog.showModal();
  }

  document.querySelectorAll('[data-service]').forEach(button => {
    button.addEventListener('click', () => {
      const service = serviceDetails[button.dataset.service];
      if (service) showDetails(service.title, 'NEXORA SERVICE', service.intro, service.sections);
    });
  });

  document.querySelectorAll('[data-case]').forEach(button => {
    button.addEventListener('click', () => {
      const caseStudy = caseStudies[button.dataset.case];
      if (caseStudy) {
        showDetails(caseStudy.title, caseStudy.kicker, caseStudy.disclaimer, caseStudy.sections);
      }
    });
  });

  detailDialog.querySelector('.dialog-close').addEventListener('click', () => detailDialog.close());
  detailDialog.addEventListener('click', event => {
    if (event.target === detailDialog) detailDialog.close();
  });
  detailDialog.querySelector('.dialog-cta').addEventListener('click', event => {
    event.preventDefault();
    detailDialog.close();
    document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    primaryNav.classList.toggle('is-open', !expanded);
  });
  primaryNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('is-open');
  }));

  const contactForm = document.querySelector('#contact-form');
  const contactStatus = document.querySelector('#contact-status');
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    contactStatus.className = 'form-status';
    if (!contactForm.reportValidity()) {
      contactStatus.classList.add('is-error');
      contactStatus.textContent = 'Please complete each required field with a valid email address.';
      return;
    }
    contactStatus.classList.add('is-success');
    contactStatus.textContent = 'Thank you. Your inquiry is confirmed for this demo; no information has been sent.';
    contactForm.reset();
  });

  const bookingForm = document.querySelector('#booking-form');
  const bookingStatus = document.querySelector('#booking-status');
  const dateInput = bookingForm.querySelector('[name="bookingDate"]');
  const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    bookingStatus.className = 'form-status booking-status';
    if (!bookingForm.reportValidity()) {
      bookingStatus.classList.add('is-error');
      bookingStatus.textContent = 'Please add your details, choose a future date, and select an available time.';
      return;
    }
    const date = new Date(`${dateInput.value}T12:00:00`);
    const dateLabel = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format(date);
    const time = bookingForm.querySelector('[name="bookingTime"]:checked').value;
    bookingStatus.classList.add('is-success');
    bookingStatus.textContent = `Demo request noted for ${dateLabel} at ${time} PT. No calendar booking or message was sent.`;
    bookingForm.reset();
    dateInput.min = localToday;
  });

  document.querySelector('#current-year').textContent = String(new Date().getFullYear());
})();
