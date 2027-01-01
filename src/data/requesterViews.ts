// The four pictures of Requester on the home page. They share one window.
import type { ImageMetadata } from 'astro';
import email from '../assets/work/requester-email.webp';
import emailPhone from '../assets/work/requester-email-phone.webp';
// The first picture of the case study's loop, so the window that grows into it does not change.
import request from '../assets/work/requester-approve-start.webp';
import requestPhone from '../assets/work/requester-request-phone.webp';
import requests from '../assets/work/requester-requests.webp';
import requestsPhone from '../assets/work/requester-requests-phone.webp';
import workflow from '../assets/work/requester-workflow.webp';
import workflowPhone from '../assets/work/requester-workflow-phone.webp';

interface View {
  id: string;
  label: string;
  /** What the picture shows, for people who cannot see it. It has to be true of both pictures. */
  alt: string;
  still: ImageMetadata;
  /** Its own picture for phones */
  phoneStill: ImageMetadata;
}

export const requesterViews: View[] = [
  {
    id: 'request',
    label: 'Request',
    alt: 'A request in Requester for two 27-inch monitors, $640, with its answers filled in and buttons to approve, reject or ask for changes.',
    still: request,
    phoneStill: requestPhone,
  },
  {
    id: 'workflow',
    label: 'Workflow',
    alt: 'The workflow of a purchase request. A manager approves first. Over $5,000 the COO approves too, then Finance, and a purchase order is raised.',
    still: workflow,
    phoneStill: workflowPhone,
  },
  {
    id: 'requests',
    label: 'My requests',
    alt: 'A person’s own requests, among them winter tires, monitors and a label printer, each with its amount, status and approvers.',
    still: requests,
    phoneStill: requestsPhone,
  },
  {
    id: 'email',
    label: 'Email',
    alt: 'The approval email for the two monitors, with the main answers, the $640 and buttons to approve or reject.',
    still: email,
    phoneStill: emailPhone,
  },
];
