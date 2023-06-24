import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-group-members-table',
  templateUrl: './group-members-table.component.html',
  styleUrls: ['./group-members-table.component.scss']
})
export class GroupMembersTableComponent implements OnInit {
  @Output()
  addNewMemberEventEmitter = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void { }

  public onAddNewMember(): void {
    this.addNewMemberEventEmitter.emit(true);
  }
}